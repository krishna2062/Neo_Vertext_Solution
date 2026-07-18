using System.Security.Claims;
using backend.DTOs;
using backend.Models;

namespace backend.Services
{
    public interface IJwtService
    {
        string GenerateAccessToken(User user);
        string GenerateRefreshToken();
        Task<RefreshToken?> CreateRefreshTokenAsync(int userId, string token);
        Task<RefreshToken?> GetRefreshTokenAsync(string token);
        Task<bool> RevokeRefreshTokenAsync(string token);
        Task<bool> ValidateRefreshTokenAsync(string token);
        ClaimsPrincipal? ValidateToken(string token);
    }
}
