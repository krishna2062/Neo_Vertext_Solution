using System.ComponentModel.DataAnnotations;
using backend.Models;

namespace backend.DTOs
{
    public class ReplyHistoryDto
    {
        public int Id { get; set; }
        public int MessageId { get; set; }
        public string RepliedByAdminName { get; set; } = string.Empty;
        public string Content { get; set; } = string.Empty;
        public string? Subject { get; set; }
        public bool IsDeleted { get; set; }
        public DateTime CreatedAt { get; set; }
    }

    public class CreateReplyDto
    {
        public int MessageId { get; set; }

        [Required]
        [MaxLength(255)]
        public string RepliedByAdminName { get; set; } = string.Empty;

        [Required]
        public string Content { get; set; } = string.Empty;

        [MaxLength(500)]
        public string? Subject { get; set; }

        // Optional visitor email override (if UI wants to use it)
        [MaxLength(255)]
        public string? VisitorEmail { get; set; }
    }
}

