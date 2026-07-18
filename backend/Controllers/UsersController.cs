using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using AutoMapper;
using backend.DTOs;
using backend.Data;
using backend.Models;
using backend.Repositories;

namespace backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class UsersController : ControllerBase
    {
        private readonly IRepository<User> _userRepository;
        private readonly IRepository<UserRole> _userRoleRepository;
        private readonly IRepository<Role> _roleRepository;
        private readonly ApplicationDbContext _context;
        private readonly IMapper _mapper;

        public UsersController(
            IRepository<User> userRepository,
            IRepository<UserRole> userRoleRepository,
            IRepository<Role> roleRepository,
            ApplicationDbContext context,
            IMapper mapper)
        {
            _userRepository = userRepository;
            _userRoleRepository = userRoleRepository;
            _roleRepository = roleRepository;
            _context = context;
            _mapper = mapper;
        }

        [HttpGet]
        public async Task<ActionResult<List<UserDto>>> GetUsers(
            [FromQuery] int page = 1,
            [FromQuery] int pageSize = 10,
            [FromQuery] string? search = null,
            [FromQuery] bool? isActive = null)
        {
            var query = _context.Users
                .Include(u => u.UserRoles)
                    .ThenInclude(ur => ur.Role)
                .AsQueryable();

            if (!string.IsNullOrEmpty(search))
            {
                query = query.Where(u => u.Username.Contains(search) || 
                                        u.Email.Contains(search) ||
                                        (u.FirstName != null && u.FirstName.Contains(search)) ||
                                        (u.LastName != null && u.LastName.Contains(search)));
            }

            if (isActive.HasValue)
            {
                query = query.Where(u => u.IsActive == isActive.Value);
            }

            var users = await query
                .OrderByDescending(u => u.CreatedAt)
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();

            var userDtos = _mapper.Map<List<UserDto>>(users);

            return Ok(userDtos);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<UserDto>> GetUser(int id)
        {
            var user = await _context.Users
                .Include(u => u.UserRoles)
                    .ThenInclude(ur => ur.Role)
                .FirstOrDefaultAsync(u => u.Id == id);

            if (user == null)
            {
                return NotFound();
            }

            var userDto = _mapper.Map<UserDto>(user);
            return Ok(userDto);
        }

        [HttpPost]
        public async Task<ActionResult<UserDto>> CreateUser([FromBody] CreateUserDto createUserDto)
        {
            // Check if user already exists
            var existingUsers = await _userRepository.FindAsync(u => u.Email == createUserDto.Email || u.Username == createUserDto.Username);
            if (existingUsers.Any())
            {
                return BadRequest(new { message = "User with this email or username already exists." });
            }

            var user = _mapper.Map<User>(createUserDto);
            user.PasswordHash = HashPassword(createUserDto.Password);
            user.IsActive = true;
            user.IsEmailVerified = false;
            user.CreatedAt = DateTime.UtcNow;

            await _userRepository.AddAsync(user);
            await _userRepository.SaveChangesAsync();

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
                await _userRoleRepository.SaveChangesAsync();
            }

            // Reload with roles
            user = await _context.Users
                .Include(u => u.UserRoles)
                    .ThenInclude(ur => ur.Role)
                .FirstOrDefaultAsync(u => u.Id == user.Id);

            var userDto = _mapper.Map<UserDto>(user);
            return CreatedAtAction(nameof(GetUser), new { id = userDto.Id }, userDto);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<UserDto>> UpdateUser(int id, [FromBody] UpdateUserDto updateUserDto)
        {
            var user = await _userRepository.GetByIdAsync(id);
            if (user == null)
            {
                return NotFound();
            }

            _mapper.Map(updateUserDto, user);
            user.UpdatedAt = DateTime.UtcNow;

            _userRepository.Update(user);
            await _userRepository.SaveChangesAsync();

            // Reload with roles
            user = await _context.Users
                .Include(u => u.UserRoles)
                    .ThenInclude(ur => ur.Role)
                .FirstOrDefaultAsync(u => u.Id == user.Id);

            var userDto = _mapper.Map<UserDto>(user);
            return Ok(userDto);
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteUser(int id)
        {
            var user = await _userRepository.GetByIdAsync(id);
            if (user == null)
            {
                return NotFound();
            }

            // Delete user roles
            var userRoles = await _userRoleRepository.FindAsync(ur => ur.UserId == id);
            await _userRoleRepository.DeleteRangeAsync(userRoles);

            await _userRepository.DeleteAsync(user);
            await _userRepository.SaveChangesAsync();

            return NoContent();
        }

        [HttpPost("{id}/roles")]
        public async Task<ActionResult> AssignRole(int id, [FromBody] AssignRoleDto assignRoleDto)
        {
            var user = await _userRepository.GetByIdAsync(id);
            if (user == null)
            {
                return NotFound();
            }

            var role = await _roleRepository.GetByIdAsync(assignRoleDto.RoleId);
            if (role == null)
            {
                return BadRequest(new { message = "Role not found." });
            }

            // Check if user already has this role
            var existingUserRole = (await _userRoleRepository.FindAsync(ur => ur.UserId == id && ur.RoleId == assignRoleDto.RoleId)).FirstOrDefault();
            if (existingUserRole != null)
            {
                return BadRequest(new { message = "User already has this role." });
            }

            var userRole = new UserRole
            {
                UserId = id,
                RoleId = assignRoleDto.RoleId,
                AssignedAt = DateTime.UtcNow
            };

            await _userRoleRepository.AddAsync(userRole);
            await _userRoleRepository.SaveChangesAsync();

            return Ok(new { message = "Role assigned successfully." });
        }

        [HttpDelete("{id}/roles/{roleId}")]
        public async Task<ActionResult> RemoveRole(int id, int roleId)
        {
            var userRole = (await _userRoleRepository.FindAsync(ur => ur.UserId == id && ur.RoleId == roleId)).FirstOrDefault();
            if (userRole == null)
            {
                return NotFound();
            }

            await _userRoleRepository.DeleteAsync(userRole);
            await _userRoleRepository.SaveChangesAsync();

            return Ok(new { message = "Role removed successfully." });
        }

        [HttpGet("roles")]
        public async Task<ActionResult<List<RoleDto>>> GetRoles()
        {
            var roles = await _roleRepository.GetAllAsync();
            var roleDtos = _mapper.Map<List<RoleDto>>(roles);
            return Ok(roleDtos);
        }

        private string HashPassword(string password)
        {
            using var sha256 = System.Security.Cryptography.SHA256.Create();
            var bytes = System.Text.Encoding.UTF8.GetBytes(password);
            var hash = sha256.ComputeHash(bytes);
            return Convert.ToBase64String(hash);
        }
    }
}
