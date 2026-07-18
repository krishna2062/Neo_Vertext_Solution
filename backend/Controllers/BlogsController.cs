using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using AutoMapper;
using backend.DTOs;
using backend.Data;
using backend.Models;
using backend.Repositories;

namespace backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class BlogsController : ControllerBase
    {
        private readonly IRepository<Blog> _blogRepository;
        private readonly ApplicationDbContext _context;
        private readonly IMapper _mapper;

        public BlogsController(
            IRepository<Blog> blogRepository,
            ApplicationDbContext context,
            IMapper mapper)
        {
            _blogRepository = blogRepository;
            _context = context;
            _mapper = mapper;
        }

        [HttpGet]
        [AllowAnonymous]
        public async Task<ActionResult<List<BlogDto>>> GetBlogs(
            [FromQuery] int page = 1,
            [FromQuery] int pageSize = 10,
            [FromQuery] string? search = null,
            [FromQuery] BlogStatus? status = null,
            [FromQuery] string? category = null)
        {
            var query = _context.Blogs
                .Include(b => b.Comments)
                .AsQueryable();

            if (!string.IsNullOrEmpty(search))
            {
                query = query.Where(b => b.Title.Contains(search) || 
                                        (b.ShortDescription != null && b.ShortDescription.Contains(search)));
            }

            if (status.HasValue)
            {
                query = query.Where(b => b.Status == status.Value);
            }

            if (!string.IsNullOrEmpty(category))
            {
                query = query.Where(b => b.Category == category);
            }

            var blogs = await query
                .OrderByDescending(b => b.PublishedAt)
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();

            var blogDtos = _mapper.Map<List<BlogDto>>(blogs);

            return Ok(blogDtos);
        }

        [HttpGet("{id}")]
        [AllowAnonymous]
        public async Task<ActionResult<BlogDto>> GetBlog(int id)
        {
            var blog = await _context.Blogs
                .Include(b => b.Comments)
                .FirstOrDefaultAsync(b => b.Id == id);

            if (blog == null)
            {
                return NotFound();
            }

            // Increment view count
            blog.ViewCount++;
            _blogRepository.Update(blog);
            await _blogRepository.SaveChangesAsync();

            var blogDto = _mapper.Map<BlogDto>(blog);
            return Ok(blogDto);
        }

        [HttpGet("slug/{slug}")]
        [AllowAnonymous]
        public async Task<ActionResult<BlogDto>> GetBlogBySlug(string slug)
        {
            var blog = await _context.Blogs
                .Include(b => b.Comments)
                .FirstOrDefaultAsync(b => b.Slug == slug);

            if (blog == null)
            {
                return NotFound();
            }

            // Increment view count
            blog.ViewCount++;
            _blogRepository.Update(blog);
            await _blogRepository.SaveChangesAsync();

            var blogDto = _mapper.Map<BlogDto>(blog);
            return Ok(blogDto);
        }

        [HttpPost]
        public async Task<ActionResult<BlogDto>> CreateBlog([FromBody] CreateBlogDto createBlogDto)
        {
            var blog = _mapper.Map<Blog>(createBlogDto);
            blog.CreatedAt = DateTime.UtcNow;
            blog.PublishedAt = DateTime.UtcNow;

            await _blogRepository.AddAsync(blog);
            await _blogRepository.SaveChangesAsync();

            var blogDto = _mapper.Map<BlogDto>(blog);
            return CreatedAtAction(nameof(GetBlog), new { id = blogDto.Id }, blogDto);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<BlogDto>> UpdateBlog(int id, [FromBody] UpdateBlogDto updateBlogDto)
        {
            var blog = await _blogRepository.GetByIdAsync(id);
            if (blog == null)
            {
                return NotFound();
            }

            _mapper.Map(updateBlogDto, blog);
            blog.UpdatedAt = DateTime.UtcNow;

            _blogRepository.Update(blog);
            await _blogRepository.SaveChangesAsync();

            var blogDto = _mapper.Map<BlogDto>(blog);
            return Ok(blogDto);
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteBlog(int id)
        {
            var blog = await _blogRepository.GetByIdAsync(id);
            if (blog == null)
            {
                return NotFound();
            }

            await _blogRepository.DeleteAsync(blog);
            await _blogRepository.SaveChangesAsync();

            return NoContent();
        }

        [HttpGet("categories")]
        [AllowAnonymous]
        public async Task<ActionResult<List<string>>> GetCategories()
        {
            var categories = await _context.Blogs
                .Where(b => b.Category != null && b.Status == BlogStatus.Published)
                .Select(b => b.Category)
                .Distinct()
                .ToListAsync();

            return Ok(categories);
        }

        [HttpGet("{id}/comments")]
        [AllowAnonymous]
        public async Task<ActionResult<List<BlogCommentDto>>> GetBlogComments(int id)
        {
            var blog = await _blogRepository.GetByIdAsync(id);
            if (blog == null)
            {
                return NotFound();
            }

            var comments = await _context.BlogComments
                .Where(c => c.BlogId == id)
                .OrderByDescending(c => c.CreatedAt)
                .ToListAsync();

            var commentDtos = _mapper.Map<List<BlogCommentDto>>(comments);
            return Ok(commentDtos);
        }

        [HttpPost("{id}/comments")]
        [AllowAnonymous]
        public async Task<ActionResult<BlogCommentDto>> AddBlogComment(int id, [FromBody] CreateBlogCommentDto createCommentDto)
        {
            var blog = await _blogRepository.GetByIdAsync(id);
            if (blog == null)
            {
                return NotFound();
            }

            if (!blog.AllowComments)
            {
                return BadRequest(new { message = "Comments are not allowed for this blog." });
            }

            var comment = _mapper.Map<BlogComment>(createCommentDto);
            comment.BlogId = id;
            comment.CreatedAt = DateTime.UtcNow;

            await _context.BlogComments.AddAsync(comment);
            await _context.SaveChangesAsync();

            var commentDto = _mapper.Map<BlogCommentDto>(comment);
            return Ok(commentDto);
        }
    }
}
