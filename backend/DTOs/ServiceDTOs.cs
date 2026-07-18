using System.ComponentModel.DataAnnotations;
using backend.Models;

namespace backend.DTOs
{
    public class ServiceDto
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string? ShortDescription { get; set; }
        public string? Description { get; set; }
        public string? IconUrl { get; set; }
        public string? ImageUrl { get; set; }
        public decimal? Price { get; set; }
        public string? PriceUnit { get; set; }
        public int DisplayOrder { get; set; }
        public bool IsFeatured { get; set; }
        public ServiceStatus Status { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime? UpdatedAt { get; set; }
    }

    public class CreateServiceDto
    {
        [Required]
        [MaxLength(255)]
        public string Title { get; set; } = string.Empty;

        [MaxLength(500)]
        public string? ShortDescription { get; set; }

        public string? Description { get; set; }

        [MaxLength(500)]
        public string? IconUrl { get; set; }

        [MaxLength(500)]
        public string? ImageUrl { get; set; }

        public decimal? Price { get; set; }

        [MaxLength(50)]
        public string? PriceUnit { get; set; }

        public int DisplayOrder { get; set; } = 0;

        public bool IsFeatured { get; set; } = false;

        public ServiceStatus Status { get; set; } = ServiceStatus.Draft;
    }

    public class UpdateServiceDto
    {
        [Required]
        [MaxLength(255)]
        public string Title { get; set; } = string.Empty;

        [MaxLength(500)]
        public string? ShortDescription { get; set; }

        public string? Description { get; set; }

        [MaxLength(500)]
        public string? IconUrl { get; set; }

        [MaxLength(500)]
        public string? ImageUrl { get; set; }

        public decimal? Price { get; set; }

        [MaxLength(50)]
        public string? PriceUnit { get; set; }

        public int DisplayOrder { get; set; } = 0;

        public bool IsFeatured { get; set; } = false;

        public ServiceStatus Status { get; set; } = ServiceStatus.Draft;
    }
}
