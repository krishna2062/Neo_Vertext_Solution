using System.Security.Claims;
using AutoMapper;
using Microsoft.EntityFrameworkCore;
using backend.DTOs;
using backend.Models;
using backend.Repositories;

namespace backend.Services
{
    public class AuthService : IAuthService
    {
        private readonly IRepository<User> _userRepository;
        private readonly IRepository<UserRole> _userRoleRepository;
        private readonly IRepository<Role> _roleRepository;
        private readonly IJwtService _jwtService;
        private readonly IMapper _mapper;

        public AuthService(
            IRepository<User> userRepository,
            IRepository<UserRole> userRoleRepository,
            IRepository<Role> roleRepository,
            IJwtService jwtService,
            IMapper mapper)
        {
            _userRepository = userRepository;
            _userRoleRepository = userRoleRepository;
            _roleRepository = roleRepository;
            _jwtService = jwtService;
            _mapper = mapper;
        }

        public async Task<AuthResponseDto?> RegisterAsync(RegisterDto registerDto)
        {
            // Check if user already exists
            var existingUser = await _userRepository.FindAsync(u => u.Email == registerDto.Email || u.Username == registerDto.Username);
            if (existingUser.Any())
            {
                return null;
            }

            // Create new user
            var user = _mapper.Map<User>(registerDto);
            user.PasswordHash = HashPassword(registerDto.Password);
            user.IsActive = true;
            user.IsEmailVerified = false;
            user.CreatedAt = DateTime.UtcNow;

            await _userRepository.AddAsync(user);

            // Assign default role
            var defaultRole = (await _roleRepository.FindAsync(r => r.Name == "User")).FirstOrDefault();
            if (defaultRole != null)
            {
                var userRole = new UserRole
                {
                    UserId = user.Id,
                    RoleId = defaultRole.Id,
                    AssignedAt = DateTime.UtcNow
                };
                await _userRoleRepository.AddAsync(userRole);
            }

            // Reload user with roles
            // Reload user with roles
user = await _userRepository.GetByIdAsync(user.Id);

if (user == null)
{
    throw new InvalidOperationException("User could not be loaded after registration.");
}

var userRoles = await _userRoleRepository.FindAsync(ur => ur.UserId == user.Id);

foreach (var ur in userRoles)
{
    var role = await _roleRepository.GetByIdAsync(ur.RoleId);

    if (role != null)
    {
        user.UserRoles.Add(ur);
        ur.Role = role;
    }
}

// Generate tokens
var accessToken = _jwtService.GenerateAccessToken(user!);
var refreshToken = _jwtService.GenerateRefreshToken();

await _jwtService.CreateRefreshTokenAsync(user.Id, refreshToken);

            return new AuthResponseDto
            {
                Token = accessToken,
                RefreshToken = refreshToken,
                User = _mapper.Map<UserDto>(user)
            };
        }

        public async Task<AuthResponseDto?> LoginAsync(LoginDto loginDto)
        {
            // Find user by email
            var users = await _userRepository.FindAsync(u => u.Email == loginDto.Email);
            var user = users.FirstOrDefault();

            if (user == null || !VerifyPassword(loginDto.Password, user.PasswordHash))
            {
                return null;
            }

            if (!user.IsActive)
            {
                return null;
            }

            // Load user roles
            var userRoles = await _userRoleRepository.FindAsync(ur => ur.UserId == user.Id);
            foreach (var ur in userRoles)
            {
                var role = await _roleRepository.GetByIdAsync(ur.RoleId);
                if (role != null)
                {
                    user.UserRoles.Add(ur);
                    ur.Role = role;
                }
            }

            // Update last login
            user.LastLoginAt = DateTime.UtcNow;
            _userRepository.Update(user);

            // Generate tokens
            var accessToken = _jwtService.GenerateAccessToken(user);
            var refreshToken = _jwtService.GenerateRefreshToken();
            await _jwtService.CreateRefreshTokenAsync(user.Id, refreshToken);

            return new AuthResponseDto
            {
                Token = accessToken,
                RefreshToken = refreshToken,
                User = _mapper.Map<UserDto>(user)
            };
        }

        public async Task<AuthResponseDto?> RefreshTokenAsync(RefreshTokenDto refreshTokenDto)
        {
            // Validate refresh token
            var isValid = await _jwtService.ValidateRefreshTokenAsync(refreshTokenDto.Token);
            if (!isValid)
            {
                return null;
            }

            var refreshToken = await _jwtService.GetRefreshTokenAsync(refreshTokenDto.Token);
            if (refreshToken == null)
            {
                return null;
            }

            // Get user
            var user = await _userRepository.GetByIdAsync(refreshToken.UserId);
            if (user == null || !user.IsActive)
            {
                return null;
            }

            // Load user roles
            var userRoles = await _userRoleRepository.FindAsync(ur => ur.UserId == user.Id);
            foreach (var ur in userRoles)
            {
                var role = await _roleRepository.GetByIdAsync(ur.RoleId);
                if (role != null)
                {
                    user.UserRoles.Add(ur);
                    ur.Role = role;
                }
            }

            // Revoke old refresh token
            await _jwtService.RevokeRefreshTokenAsync(refreshTokenDto.Token);

            // Generate new tokens
            var accessToken = _jwtService.GenerateAccessToken(user);
            var newRefreshToken = _jwtService.GenerateRefreshToken();
            await _jwtService.CreateRefreshTokenAsync(user.Id, newRefreshToken);

            return new AuthResponseDto
            {
                Token = accessToken,
                RefreshToken = newRefreshToken,
                User = _mapper.Map<UserDto>(user)
            };
        }

        public async Task<bool> LogoutAsync(string token)
        {
            return await _jwtService.RevokeRefreshTokenAsync(token);
        }

        public async Task<bool> ChangePasswordAsync(int userId, ChangePasswordDto changePasswordDto)
        {
            var user = await _userRepository.GetByIdAsync(userId);
            if (user == null)
            {
                return false;
            }

            if (!VerifyPassword(changePasswordDto.CurrentPassword, user.PasswordHash))
            {
                return false;
            }

            user.PasswordHash = HashPassword(changePasswordDto.NewPassword);
            user.UpdatedAt = DateTime.UtcNow;
            _userRepository.Update(user);

            return true;
        }

        private string HashPassword(string password)
        {
            // In production, use a proper password hashing library like BCrypt
            // For now, using a simple hash - this should be replaced with BCrypt
            using var sha256 = System.Security.Cryptography.SHA256.Create();
            var bytes = System.Text.Encoding.UTF8.GetBytes(password);
            var hash = sha256.ComputeHash(bytes);
            return Convert.ToBase64String(hash);
        }

        private bool VerifyPassword(string password, string hash)
        {
            var passwordHash = HashPassword(password);
            return passwordHash == hash;
        }
    }
}
