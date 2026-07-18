using System.ComponentModel.DataAnnotations;
using System.Collections.Generic;

namespace backend.Models
{
    public class Message

    {
        [Key]
        public int Id { get; set; }

        public int? SenderId { get; set; }

        public int? ReceiverId { get; set; }

        [Required]
        [MaxLength(255)]
        public string SenderName { get; set; } = string.Empty;

        [MaxLength(255)]
        public string? SenderEmail { get; set; }

        [MaxLength(20)]
        public string? SenderPhone { get; set; }


        [Required]
        public string Content { get; set; } = string.Empty;

        [MaxLength(500)]
        public string? Subject { get; set; }

        public bool IsRead { get; set; } = false;

        public DateTime ReadAt { get; set; }

        public MessageStatus Status { get; set; } = MessageStatus.New;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        // Navigation properties
        public virtual User? Sender { get; set; }
        public virtual User? Receiver { get; set; }

        public virtual ICollection<ReplyHistory> ReplyHistories { get; set; } = new List<ReplyHistory>();

    }

    public enum MessageStatus
    {
        New = 0,
        Read = 1,
        Archived = 2,
        Deleted = 3
    }
}
