using System.ComponentModel.DataAnnotations;

namespace backend.DTOs
{
    public class HomepageCmsDto
    {
        public int Id { get; set; }
        public string SectionName { get; set; } = string.Empty;
        public string Title { get; set; } = string.Empty;
        public string? Content { get; set; }
        public string? ImageUrl { get; set; }
        public string? BackgroundImageUrl { get; set; }
        public string? LinkUrl { get; set; }
        public string? LinkText { get; set; }
        public string? ButtonText { get; set; }
        public string? ButtonStyle { get; set; }
        public int DisplayOrder { get; set; }
        public bool IsActive { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime? UpdatedAt { get; set; }
    }

    public class CreateHomepageCmsDto
    {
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
    }

    public class UpdateHomepageCmsDto
    {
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
    }
}
