using System.ComponentModel.DataAnnotations;

namespace backend.Models
{
    public class HomepageCMS
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(100)]
        public string SectionName { get; set; } = string.Empty;

        [Required]
        [MaxLength(255)]
        public string Title { get; set; } = string.Empty;

        public string? Content { get; set; }

        [MaxLength(500)]
        public string? ImageUrl { get; set; }

        [MaxLength(500)]
        public string? BackgroundImageUrl { get; set; }

        [MaxLength(500)]
        public string? LinkUrl { get; set; }

        [MaxLength(255)]
        public string? LinkText { get; set; }

        [MaxLength(100)]
        public string? ButtonText { get; set; }

        [MaxLength(50)]
        public string? ButtonStyle { get; set; }

        public int DisplayOrder { get; set; } = 0;

        public bool IsActive { get; set; } = true;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public DateTime? UpdatedAt { get; set; }
    }
}
