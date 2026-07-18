using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using AutoMapper;
using backend.DTOs;
using backend.Models;
using backend.Repositories;

namespace backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class MediaController : ControllerBase
    {
        private readonly IRepository<Media> _mediaRepository;
        private readonly IMapper _mapper;
        private readonly IWebHostEnvironment _environment;

        public MediaController(
            IRepository<Media> mediaRepository,
            IMapper mapper,
            IWebHostEnvironment environment)
        {
            _mediaRepository = mediaRepository;
            _mapper = mapper;
            _environment = environment;
        }

        [HttpGet]
        public async Task<ActionResult<List<MediaDto>>> GetMedia(
            [FromQuery] int page = 1,
            [FromQuery] int pageSize = 10,
            [FromQuery] string? search = null,
            [FromQuery] string? type = null)
        {
            var query = await _mediaRepository.GetAllAsync();

            if (!string.IsNullOrEmpty(search))
            {
                query = query.Where(m => m.FileName.Contains(search) || 
                                        (m.AltText != null && m.AltText.Contains(search)));
            }

            if (!string.IsNullOrEmpty(type))
            {
                query = query.Where(m => m.MimeType == type);
            }

            var mediaItems = query
                .OrderByDescending(m => m.CreatedAt)
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .ToList();

            var mediaDtos = _mapper.Map<List<MediaDto>>(mediaItems);

            return Ok(mediaDtos);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<MediaDto>> GetMedia(int id)
        {
            var media = await _mediaRepository.GetByIdAsync(id);
            if (media == null)
            {
                return NotFound();
            }

            var mediaDto = _mapper.Map<MediaDto>(media);
            return Ok(mediaDto);
        }

        [HttpPost("upload")]
        public async Task<ActionResult<MediaDto>> UploadMedia([FromForm] IFormFile file, [FromForm] string? altText = null)
        {
            if (file == null || file.Length == 0)
            {
                return BadRequest(new { message = "No file uploaded." });
            }

            // Validate file size (10MB max)
            if (file.Length > 10 * 1024 * 1024)
            {
                return BadRequest(new { message = "File size exceeds 10MB limit." });
            }

            // Validate file extension
            var allowedExtensions = new[] { ".jpg", ".jpeg", ".png", ".gif", ".pdf", ".doc", ".docx", ".xls", ".xlsx" };
            var fileExtension = Path.GetExtension(file.FileName).ToLowerInvariant();
            if (!allowedExtensions.Contains(fileExtension))
            {
                return BadRequest(new { message = "File type not allowed." });
            }

            // Create uploads directory if it doesn't exist
            var uploadsFolder = Path.Combine(_environment.WebRootPath, "uploads");
            if (!Directory.Exists(uploadsFolder))
            {
                Directory.CreateDirectory(uploadsFolder);
            }

            // Generate unique filename
            var uniqueFileName = $"{Guid.NewGuid()}{fileExtension}";
            var filePath = Path.Combine(uploadsFolder, uniqueFileName);

            // Save file
            using (var stream = new FileStream(filePath, FileMode.Create))
            {
                await file.CopyToAsync(stream);
            }

            // Create media record
            var media = new Media
            {
                FileName = file.FileName,
                FilePath = $"/uploads/{uniqueFileName}",
                FileUrl = $"/uploads/{uniqueFileName}",
                FileSize = file.Length,
                MimeType = file.ContentType,
                AltText = altText,
                CreatedAt = DateTime.UtcNow
            };

            await _mediaRepository.AddAsync(media);
            await _mediaRepository.SaveChangesAsync();

            var mediaDto = _mapper.Map<MediaDto>(media);
            return CreatedAtAction(nameof(GetMedia), new { id = mediaDto.Id }, mediaDto);
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteMedia(int id)
        {
            var media = await _mediaRepository.GetByIdAsync(id);
            if (media == null)
            {
                return NotFound();
            }

            // Delete physical file
            var filePath = Path.Combine(_environment.WebRootPath, media.FilePath.TrimStart('/'));
            if (System.IO.File.Exists(filePath))
            {
                System.IO.File.Delete(filePath);
            }

            await _mediaRepository.DeleteAsync(media);
            await _mediaRepository.SaveChangesAsync();

            return NoContent();
        }
    }
}
