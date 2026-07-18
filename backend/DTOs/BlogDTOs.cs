using System.ComponentModel.DataAnnotations;
using backend.Models;

namespace backend.DTOs
{
    public class BlogDto
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Slug { get; set; } = string.Empty;
        public string? ShortDescription { get; set; }
        public string? Content { get; set; }
        public string? FeaturedImageUrl { get; set; }
        public string? Author { get; set; }
        public string? Category { get; set; }
        public string? Tags { get; set; }
        public int ViewCount { get; set; }
        public bool AllowComments { get; set; }
        public BlogStatus Status { get; set; }
        public DateTime PublishedAt { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime? UpdatedAt { get; set; }
        public List<BlogCommentDto> Comments { get; set; } = new();
    }

    public class CreateBlogDto
    {
        [Required]
        [MaxLength(255)]
        public string Title { get; set; } = string.Empty;

        [Required]
        [MaxLength(500)]
        public string Slug { get; set; } = string.Empty;

        [MaxLength(500)]
        public string? ShortDescription { get; set; }

        public string? Content { get; set; }

        [MaxLength(500)]
        public string? FeaturedImageUrl { get; set; }

        [MaxLength(255)]
        public string? Author { get; set; }

        [MaxLength(255)]
        public string? Category { get; set; }

        [MaxLength(500)]
        public string? Tags { get; set; }

        public bool AllowComments { get; set; } = true;

        public BlogStatus Status { get; set; } = BlogStatus.Draft;

        public DateTime PublishedAt { get; set; } = DateTime.UtcNow;
    }

    public class UpdateBlogDto
    {
        [Required]
        [MaxLength(255)]
        public string Title { get; set; } = string.Empty;

        [Required]
        [MaxLength(500)]
        public string Slug { get; set; } = string.Empty;

        [MaxLength(500)]
        public string? ShortDescription { get; set; }

        public string? Content { get; set; }

        [MaxLength(500)]
        public string? FeaturedImageUrl { get; set; }

        [MaxLength(255)]
        public string? Author { get; set; }

        [MaxLength(255)]
        public string? Category { get; set; }

        [MaxLength(500)]
        public string? Tags { get; set; }

        public bool AllowComments { get; set; } = true;

        public BlogStatus Status { get; set; } = BlogStatus.Draft;

        public DateTime PublishedAt { get; set; } = DateTime.UtcNow;
    }

    public class BlogCommentDto
    {
        public int Id { get; set; }
        public int BlogId { get; set; }
        public string AuthorName { get; set; } = string.Empty;
        public string? AuthorEmail { get; set; }
        public string Comment { get; set; } = string.Empty;
        public bool IsApproved { get; set; }
        public DateTime CreatedAt { get; set; }
    }

    public class CreateBlogCommentDto
    {
        [Required]
        public int BlogId { get; set; }

        [Required]
        [MaxLength(255)]
        public string AuthorName { get; set; } = string.Empty;

        [MaxLength(255)]
        public string? AuthorEmail { get; set; }

        [Required]
        public string Comment { get; set; } = string.Empty;
    }

    public class UpdateBlogCommentDto
    {
        [Required]
        public bool IsApproved { get; set; }
    }
}
