using System.ComponentModel.DataAnnotations;
using backend.Models;

namespace backend.DTOs
{
    public class MessageDto
    {
        public int Id { get; set; }
        public int? SenderId { get; set; }
        public int? ReceiverId { get; set; }
        public string SenderName { get; set; } = string.Empty;
        public string? SenderEmail { get; set; }
        public string? SenderPhone { get; set; }
        public string Content { get; set; } = string.Empty;

        public string? Subject { get; set; }
        public bool IsRead { get; set; }
        public DateTime ReadAt { get; set; }
        public MessageStatus Status { get; set; }
        public DateTime CreatedAt { get; set; }
    }

    public class CreateMessageDto
    {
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
    }

    public class UpdateMessageStatusDto
    {
        [Required]
        public MessageStatus Status { get; set; }
    }


    public class MarkAsReadDto
    {
        [Required]
        public bool IsRead { get; set; }
    }
}
