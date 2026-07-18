using System.Security.Cryptography;
using System.Text;
using Microsoft.Extensions.Caching.Memory;

namespace backend.Services.SpamAndRateLimit
{
    public class SpamProtectionService
    {
        private readonly IMemoryCache _cache;

        public SpamProtectionService(IMemoryCache cache)
        {
            _cache = cache;
        }

        public bool IsDuplicate(string? email, string content, TimeSpan window)
        {
            var e = (email ?? string.Empty).Trim().ToLowerInvariant();
            var c = (content ?? string.Empty).Trim();
            if (string.IsNullOrWhiteSpace(e) || string.IsNullOrWhiteSpace(c))
                return false;

            var hash = Hash(e + "|" + c);
            var key = $"dup:{hash}";

            if (_cache.TryGetValue(key, out _))
            {
                return true;
            }

            _cache.Set(key, true, window);
            return false;
        }

        private static string Hash(string input)
        {
            using var sha = SHA256.Create();
            var bytes = sha.ComputeHash(Encoding.UTF8.GetBytes(input));
            return Convert.ToHexString(bytes);
        }
    }
}

