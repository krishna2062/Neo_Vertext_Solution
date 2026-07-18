using System.ComponentModel.DataAnnotations;

namespace backend.DTOs
{
    public class ReplyDto
    {
        [Required]
        public int MessageId { get; set; }

        [Required]
        public string Content { get; set; } = string.Empty;

        [MaxLength(500)]
        public string? Subject { get; set; }

        // Admin identity
        [Required]
        public string RepliedByAdminName { get; set; } = string.Empty;

        // Visitor email used to send reply (if UI provides it)
        [MaxLength(255)]
        public string? VisitorEmail { get; set; }
    }
}

