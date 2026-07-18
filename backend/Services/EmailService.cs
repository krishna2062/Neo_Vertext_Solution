using System.Net;
using System.Net.Mail;
using backend.Models;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;

namespace backend.Services
{
    public class EmailService : IEmailService
    {
        private readonly IConfiguration _configuration;
        private readonly ILogger<EmailService> _logger;

        public EmailService(IConfiguration configuration, ILogger<EmailService> logger)
        {
            _configuration = configuration;
            _logger = logger;
        }

        private SmtpClient CreateSmtpClient()
        {
            var host = _configuration["Smtp:Host"];
            var portStr = _configuration["Smtp:Port"];
            var user = _configuration["Smtp:Username"];
            var pass = _configuration["Smtp:Password"];
            var enableSslStr = _configuration["Smtp:EnableSsl"];

            if (string.IsNullOrWhiteSpace(host) || string.IsNullOrWhiteSpace(portStr))
                throw new InvalidOperationException("SMTP is not configured (Smtp:Host/Smtp:Port missing)." );

            int port = int.TryParse(portStr, out var p) ? p : 587;
            bool enableSsl = bool.TryParse(enableSslStr, out var s) ? s : true;

            var client = new SmtpClient(host, port)
            {
                EnableSsl = enableSsl,
                DeliveryMethod = SmtpDeliveryMethod.Network
            };

            if (!string.IsNullOrWhiteSpace(user))
            {
                client.Credentials = new NetworkCredential(user, pass);
            }

            return client;
        }

        private string GetFromAddress()
        {
            return _configuration["Smtp:FromAddress"] ?? _configuration["Smtp:Username"] ?? "no-reply@example.com";
        }

        private string GetAdminToAddress()
        {
            // Fixed to your requirement
            return "neovertexsolutions@gmail.com";
        }

        public async Task SendNewMessageNotificationAsync(Message message, CancellationToken cancellationToken = default)
        {
            bool enabled = bool.TryParse(_configuration["Smtp:Enabled"], out var e) ? e : true;
            if (!enabled) return;

            if (string.IsNullOrWhiteSpace(message.SenderEmail))
                return; // can't notify visitor

            try
            {
                using var smtp = CreateSmtpClient();

                var from = GetFromAddress();

                using var mail = new MailMessage
                {
                    From = new MailAddress(from),
                    Subject = $"New Contact Message: {message.Subject ?? "(no subject)"}",
                    Body = $"You received a new contact message.\n\n"
                        + $"From: {message.SenderName}\n"
                        + $"Email: {message.SenderEmail}\n"
                        + $"Phone: {message.SenderPhone ?? "(none)"}\n\n"
                        + $"Message:\n{message.Content}\n\n"
                        + $"Received at (UTC): {message.CreatedAt:u}",
                    IsBodyHtml = false
                };

                mail.To.Add(GetAdminToAddress());

                // SmtpClient in .NET has no native cancellation token; best-effort
                await smtp.SendMailAsync(mail);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to send new message notification email.");
            }
        }

        public async Task SendAutoReplyAsync(Message message, CancellationToken cancellationToken = default)
        {
            bool enabled = bool.TryParse(_configuration["Smtp:Enabled"], out var e) ? e : true;
            if (!enabled) return;

            if (string.IsNullOrWhiteSpace(message.SenderEmail))
                return;

            try
            {
                using var smtp = CreateSmtpClient();

                var from = GetFromAddress();

                using var mail = new MailMessage
                {
                    From = new MailAddress(from),
                    Subject = $"Re: {message.Subject ?? "(no subject)"}",
                    Body = $"Hi {message.SenderName},\n\n"
                        + "Thanks for contacting NeoVertex Solution. We received your message and our team will get back to you shortly.\n\n"
                        + "— NeoVertex Solution\n"
                        + $"Received at (UTC): {message.CreatedAt:u}",
                    IsBodyHtml = false
                };

                mail.To.Add(message.SenderEmail);

                await smtp.SendMailAsync(mail);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to send auto-reply email.");
            }
        }

        public async Task SendReplyNotificationAsync(Message message, ReplyHistory reply, CancellationToken cancellationToken = default)
        {
            bool enabled = bool.TryParse(_configuration["Smtp:Enabled"], out var e) ? e : true;
            if (!enabled) return;

            if (string.IsNullOrWhiteSpace(message.SenderEmail))
                return;

            try
            {
                using var smtp = CreateSmtpClient();

                var from = GetFromAddress();

                using var mail = new MailMessage
                {
                    From = new MailAddress(from),
                    Subject = $"Reply: {reply.Subject ?? message.Subject ?? "(no subject)"}",
                    Body = $"Hi {message.SenderName},\n\n"
                        + "You have received a reply from our team:\n\n"
                        + reply.Content + "\n\n"
                        + $"— {reply.RepliedByAdminName}\n",
                    IsBodyHtml = false
                };

                mail.To.Add(message.SenderEmail);

                await smtp.SendMailAsync(mail);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to send reply notification email.");
            }
        }
    }
}

