using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Caching.Memory;

namespace backend.Services.SpamAndRateLimit
{
    public class RateLimitingService
    {
        private readonly IMemoryCache _cache;
        private readonly int _limit;
        private readonly TimeSpan _period;

        public RateLimitingService(IMemoryCache cache, int limit = 5, TimeSpan? period = null)
        {
            _cache = cache;
            _limit = limit;
            _period = period ?? TimeSpan.FromMinutes(1);
        }

        public bool Allow(string key)
        {
            var k = $"rl:{key}";
            if (!_cache.TryGetValue(k, out int count))
            {
                _cache.Set(k, 1, _period);
                return true;
            }

            if (count >= _limit)
                return false;

            _cache.Set(k, count + 1, _period);
            return true;
        }
    }
}

