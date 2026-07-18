using backend.Models;

namespace backend.Services
{
    public interface IEmailService
    {
        Task SendNewMessageNotificationAsync(Message message, CancellationToken cancellationToken = default);
        Task SendAutoReplyAsync(Message message, CancellationToken cancellationToken = default);
        Task SendReplyNotificationAsync(Message message, ReplyHistory reply, CancellationToken cancellationToken = default);
    }
}

