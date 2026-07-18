using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using AutoMapper;
using backend.DTOs;
using backend.Models;
using backend.Repositories;

namespace backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class TeamMembersController : ControllerBase
    {
        private readonly IRepository<TeamMember> _teamMemberRepository;
        private readonly IMapper _mapper;

        public TeamMembersController(
            IRepository<TeamMember> teamMemberRepository,
            IMapper mapper)
        {
            _teamMemberRepository = teamMemberRepository;
            _mapper = mapper;
        }

        [HttpGet]
        [AllowAnonymous]
        public async Task<ActionResult<List<TeamMemberDto>>> GetTeamMembers(
            [FromQuery] int page = 1,
            [FromQuery] int pageSize = 10,
            [FromQuery] string? search = null)
        {
            var query = await _teamMemberRepository.GetAllAsync();

            if (!string.IsNullOrEmpty(search))
            {
                query = query.Where(t => t.Name.Contains(search) || 
                                        (t.Role != null && t.Role.Contains(search)));
            }

            var teamMembers = query
                .OrderBy(t => t.DisplayOrder)
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .ToList();

            var teamMemberDtos = _mapper.Map<List<TeamMemberDto>>(teamMembers);

            return Ok(teamMemberDtos);
        }

        [HttpGet("{id}")]
        [AllowAnonymous]
        public async Task<ActionResult<TeamMemberDto>> GetTeamMember(int id)
        {
            var teamMember = await _teamMemberRepository.GetByIdAsync(id);
            if (teamMember == null)
            {
                return NotFound();
            }

            var teamMemberDto = _mapper.Map<TeamMemberDto>(teamMember);
            return Ok(teamMemberDto);
        }

        [HttpPost]
        public async Task<ActionResult<TeamMemberDto>> CreateTeamMember([FromBody] CreateTeamMemberDto createTeamMemberDto)
        {
            var teamMember = _mapper.Map<TeamMember>(createTeamMemberDto);
            teamMember.CreatedAt = DateTime.UtcNow;

            await _teamMemberRepository.AddAsync(teamMember);
            await _teamMemberRepository.SaveChangesAsync();

            var teamMemberDto = _mapper.Map<TeamMemberDto>(teamMember);
            return CreatedAtAction(nameof(GetTeamMember), new { id = teamMemberDto.Id }, teamMemberDto);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<TeamMemberDto>> UpdateTeamMember(int id, [FromBody] UpdateTeamMemberDto updateTeamMemberDto)
        {
            var teamMember = await _teamMemberRepository.GetByIdAsync(id);
            if (teamMember == null)
            {
                return NotFound();
            }

            _mapper.Map(updateTeamMemberDto, teamMember);
            teamMember.UpdatedAt = DateTime.UtcNow;

            _teamMemberRepository.Update(teamMember);
            await _teamMemberRepository.SaveChangesAsync();

            var teamMemberDto = _mapper.Map<TeamMemberDto>(teamMember);
            return Ok(teamMemberDto);
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteTeamMember(int id)
        {
            var teamMember = await _teamMemberRepository.GetByIdAsync(id);
            if (teamMember == null)
            {
                return NotFound();
            }

            await _teamMemberRepository.DeleteAsync(teamMember);
            await _teamMemberRepository.SaveChangesAsync();

            return NoContent();
        }
    }
}
