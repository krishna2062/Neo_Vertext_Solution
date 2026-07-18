using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using AutoMapper;
using backend.DTOs;
using backend.Models;
using backend.Repositories;
using backend.Data;

namespace backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class MessagesController : ControllerBase
    {
        private readonly IRepository<Message> _messageRepository;
        private readonly IMapper _mapper;

        public MessagesController(
            IRepository<Message> messageRepository,
            IMapper mapper)
        {
            _messageRepository = messageRepository;
            _mapper = mapper;
        }

        [HttpGet]
        public async Task<ActionResult<List<MessageDto>>> GetMessages(
            [FromQuery] int page = 1,
            [FromQuery] int pageSize = 10,
            [FromQuery] bool? isRead = null)
        {
            var query = await _messageRepository.GetAllAsync();

            if (isRead.HasValue)
            {
                query = query.Where(m => m.IsRead == isRead.Value);
            }

            var messages = query
                .OrderByDescending(m => m.CreatedAt)
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .ToList();

            var messageDtos = _mapper.Map<List<MessageDto>>(messages);

            return Ok(messageDtos);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<MessageDto>> GetMessage(int id)
        {
            var message = await _messageRepository.GetByIdAsync(id);
            if (message == null)
            {
                return NotFound();
            }

            var messageDto = _mapper.Map<MessageDto>(message);
            return Ok(messageDto);
        }

        // Public message submission moved to PublicMessagesController (spam protection, rate limiting, email notifications).
        // Admin endpoints below.


        [HttpPut("{id}/read")]
        public async Task<ActionResult> MarkAsRead(int id)
        {
            var message = await _messageRepository.GetByIdAsync(id);
            if (message == null) return NotFound();

            message.IsRead = true;
            message.ReadAt = DateTime.UtcNow;
            _messageRepository.Update(message);
            await _messageRepository.SaveChangesAsync();

            return Ok(new { message = "Message marked as read." });
        }

        [HttpPut("{id}/unread")]
        public async Task<ActionResult> MarkAsUnread(int id)
        {
            var message = await _messageRepository.GetByIdAsync(id);
            if (message == null) return NotFound();

            message.IsRead = false;
            message.ReadAt = default;
            message.Status = MessageStatus.New;
            _messageRepository.Update(message);
            await _messageRepository.SaveChangesAsync();

            return Ok(new { message = "Message marked as unread." });
        }

        [HttpPost("{id}/reply")]
        public async Task<ActionResult<ReplyHistoryDto>> ReplyToMessage(
            int id,
            [FromBody] CreateReplyDto dto,
            CancellationToken ct)
        {
            if (id != dto.MessageId) return BadRequest(new { message = "MessageId mismatch." });

            var message = await _messageRepository.GetByIdAsync(id);
            if (message == null) return NotFound();

            if (!ModelState.IsValid)
                return ValidationProblem(ModelState);

            if (string.IsNullOrWhiteSpace(dto.Content))
                return BadRequest(new { message = "Reply content is required." });

            // Persist reply history
            var reply = new ReplyHistory
            {
                MessageId = id,
                RepliedByAdminName = dto.RepliedByAdminName.Trim(),
                Content = dto.Content.Trim(),
                Subject = dto.Subject,
                CreatedAt = DateTime.UtcNow,
                IsDeleted = false
            };

            // Use EF Core DbContext directly to avoid extending the generic repository.
            // (ReplyHistories are already part of ApplicationDbContext.)
            var db = HttpContext.RequestServices.GetService(typeof(ApplicationDbContext)) as ApplicationDbContext;
            if (db == null)
                return StatusCode(StatusCodes.Status500InternalServerError, new { message = "DbContext not available." });

            await db.ReplyHistories.AddAsync(reply, ct);
            await db.SaveChangesAsync(ct);

            // Mark message as read when replied
            message.IsRead = true;
            message.ReadAt = message.ReadAt == default ? DateTime.UtcNow : message.ReadAt;
            message.Status = MessageStatus.Read;
            _messageRepository.Update(message);
            await _messageRepository.SaveChangesAsync();

            // Email best-effort will be wired in next backend edit when email endpoint wiring is confirmed.

            var replyDto = new ReplyHistoryDto
            {
                Id = reply.Id,
                MessageId = reply.MessageId,
                RepliedByAdminName = reply.RepliedByAdminName,
                Content = reply.Content,
                Subject = reply.Subject,
                IsDeleted = reply.IsDeleted,
                CreatedAt = reply.CreatedAt
            };

            return Ok(replyDto);
        }


        [HttpPost("bulk-delete")]
        public async Task<ActionResult> BulkDelete([FromBody] int[] ids)
        {
            if (ids == null || ids.Length == 0) return BadRequest(new { message = "No ids provided." });

            var all = await _messageRepository.GetAllAsync();
            var toDelete = all.Where(m => ids.Contains(m.Id)).ToList();

            if (toDelete.Count == 0) return NotFound(new { message = "No messages found for given ids." });

            _messageRepository.DeleteRange(toDelete);
            await _messageRepository.SaveChangesAsync();

            return Ok(new { deleted = toDelete.Count });
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteMessage(int id)
        {
            var message = await _messageRepository.GetByIdAsync(id);
            if (message == null) return NotFound();

            await _messageRepository.DeleteAsync(message);
            await _messageRepository.SaveChangesAsync();

            return NoContent();
        }

    }
}
