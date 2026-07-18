namespace backend.DTOs
{
    public class MessageListQueryDto
    {
        public int Page { get; set; } = 1;
        public int PageSize { get; set; } = 10;
        public bool? IsRead { get; set; }
        public string? Q { get; set; }
    }
}

