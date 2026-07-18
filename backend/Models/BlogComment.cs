using System.ComponentModel.DataAnnotations;

namespace backend.Models
{
    public class BlogComment
    {
        [Key]
        public int Id { get; set; }

        public int BlogId { get; set; }

        [Required]
        [MaxLength(255)]
        public string AuthorName { get; set; } = string.Empty;

        [MaxLength(255)]
        public string? AuthorEmail { get; set; }

        [Required]
        public string Comment { get; set; } = string.Empty;

        public bool IsApproved { get; set; } = false;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        // Navigation properties
        public virtual Blog Blog { get; set; } = null!;
    }
}
