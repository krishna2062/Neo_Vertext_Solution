using System.ComponentModel.DataAnnotations;

namespace backend.Models
{
    public class Media
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(255)]
        public string FileName { get; set; } = string.Empty;

        [Required]
        [MaxLength(500)]
        public string FilePath { get; set; } = string.Empty;

        [Required]
        [MaxLength(500)]
        public string FileUrl { get; set; } = string.Empty;

        [Required]
        [MaxLength(50)]
        public string MimeType { get; set; } = string.Empty;

        public long FileSize { get; set; }

        [MaxLength(100)]
        public string? AltText { get; set; }

        [MaxLength(255)]
        public string? Caption { get; set; }

        [MaxLength(100)]
        public string? Category { get; set; }

        public int Width { get; set; }

        public int Height { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public DateTime? UpdatedAt { get; set; }
    }
}
