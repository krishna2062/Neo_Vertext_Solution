using System.ComponentModel.DataAnnotations;

namespace backend.Models
{
    public class Blog
    {
        [Key]
        public int Id { get; set; }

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

        public int ViewCount { get; set; } = 0;

        public bool AllowComments { get; set; } = true;

        public BlogStatus Status { get; set; } = BlogStatus.Draft;

        public DateTime PublishedAt { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public DateTime? UpdatedAt { get; set; }

        // Navigation properties
        public virtual ICollection<BlogComment> Comments { get; set; } = new List<BlogComment>();
    }

    public enum BlogStatus
    {
        Draft = 0,
        Published = 1,
        Archived = 2
    }
}
