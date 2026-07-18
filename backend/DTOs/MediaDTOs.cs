using System.ComponentModel.DataAnnotations;

namespace backend.DTOs
{
    public class MediaDto
    {
        public int Id { get; set; }
        public string FileName { get; set; } = string.Empty;
        public string FilePath { get; set; } = string.Empty;
        public string FileUrl { get; set; } = string.Empty;
        public string MimeType { get; set; } = string.Empty;
        public long FileSize { get; set; }
        public string? AltText { get; set; }
        public string? Caption { get; set; }
        public string? Category { get; set; }
        public int Width { get; set; }
        public int Height { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime? UpdatedAt { get; set; }
    }

    public class CreateMediaDto
    {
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
    }

    public class UpdateMediaDto
    {
        [Required]
        [MaxLength(255)]
        public string FileName { get; set; } = string.Empty;

        [MaxLength(100)]
        public string? AltText { get; set; }

        [MaxLength(255)]
        public string? Caption { get; set; }

        [MaxLength(100)]
        public string? Category { get; set; }
    }

    public class FileUploadDto
    {
        public IFormFile File { get; set; } = null!;

        [MaxLength(100)]
        public string? AltText { get; set; }

        [MaxLength(255)]
        public string? Caption { get; set; }

        [MaxLength(100)]
        public string? Category { get; set; }
    }
}
