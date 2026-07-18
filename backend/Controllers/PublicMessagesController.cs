using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using AutoMapper;
using backend.DTOs;
using backend.Models;
using backend.Repositories;
using backend.Services;
using backend.Services.SpamAndRateLimit;

namespace backend.Controllers
{
    [ApiController]

    [Route("api/public-messages")]
    [AllowAnonymous]
    public class PublicMessagesController : ControllerBase
    {
        private readonly IRepository<Message> _messageRepository;
        private readonly IMapper _mapper;
        private readonly IEmailService _emailService;
        private readonly SpamProtectionService _spam;
        private readonly RateLimitingService _rate;

        public PublicMessagesController(
            IRepository<Message> messageRepository,
            IMapper mapper,
            IEmailService emailService,
            SpamProtectionService spam,
            RateLimitingService rate)
        {
            _messageRepository = messageRepository;
            _mapper = mapper;
            _emailService = emailService;
            _spam = spam;
            _rate = rate;
        }

        [HttpPost]
        public async Task<ActionResult<MessageDto>> Create([FromBody] CreateMessageDto dto, CancellationToken ct)
        {
            // rate limiting
            var ip = HttpContext.Connection.RemoteIpAddress?.ToString() ?? "unknown";
            if (!_rate.Allow(ip))
            {
                return StatusCode(StatusCodes.Status429TooManyRequests, new { message = "Too many requests. Please try again later." });
            }

            // spam protection (dedup)
            var duplicate = _spam.IsDuplicate(dto.SenderEmail, dto.Content, TimeSpan.FromMinutes(10));
            if (duplicate)
            {
                // still return 201 to avoid user enumeration
                return StatusCode(StatusCodes.Status202Accepted, new { message = "Request accepted." });
            }

            var message = _mapper.Map<Message>(dto);
            message.SenderPhone = dto.SenderPhone;
            message.CreatedAt = DateTime.UtcNow;
            message.IsRead = false;
            message.Status = MessageStatus.New;

            await _messageRepository.AddAsync(message);
            await _messageRepository.SaveChangesAsync();

            // Email best-effort; failures should not break UX
            _ = _emailService.SendNewMessageNotificationAsync(message, ct);
            _ = _emailService.SendAutoReplyAsync(message, ct);

            var messageDto = _mapper.Map<MessageDto>(message);
            return CreatedAtAction(nameof(Create), new { id = messageDto.Id }, messageDto);
        }

        // placeholder for future endpoints
    }
}

