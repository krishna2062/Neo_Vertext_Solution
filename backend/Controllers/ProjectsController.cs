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
    public class ProjectsController : ControllerBase
    {
        private readonly IRepository<Project> _projectRepository;
        private readonly IRepository<Technology> _technologyRepository;
        private readonly IRepository<ProjectTechnology> _projectTechnologyRepository;
        private readonly IRepository<ProjectImage> _projectImageRepository;
        private readonly ApplicationDbContext _context;
        private readonly IMapper _mapper;

        public ProjectsController(
            IRepository<Project> projectRepository,
            IRepository<Technology> technologyRepository,
            IRepository<ProjectTechnology> projectTechnologyRepository,
            IRepository<ProjectImage> projectImageRepository,
            ApplicationDbContext context,
            IMapper mapper)
        {
            _projectRepository = projectRepository;
            _technologyRepository = technologyRepository;
            _projectTechnologyRepository = projectTechnologyRepository;
            _projectImageRepository = projectImageRepository;
            _context = context;
            _mapper = mapper;
        }

        [HttpGet]
        public async Task<ActionResult<List<ProjectDto>>> GetProjects(
            [FromQuery] int page = 1,
            [FromQuery] int pageSize = 10,
            [FromQuery] string? search = null,
            [FromQuery] ProjectStatus? status = null)
        {
            var query = _context.Projects
                .Include(p => p.ProjectTechnologies)
                    .ThenInclude(pt => pt.Technology)
                .Include(p => p.ProjectImages)
                .AsQueryable();

            if (!string.IsNullOrEmpty(search))
            {
                query = query.Where(p => p.Title.Contains(search) || 
                                        (p.ShortDescription != null && p.ShortDescription.Contains(search)));
            }

            if (status.HasValue)
            {
                query = query.Where(p => p.Status == status.Value);
            }

            var projects = await query
                .OrderByDescending(p => p.CreatedAt)
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();

            var projectDtos = _mapper.Map<List<ProjectDto>>(projects);

            return Ok(projectDtos);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ProjectDto>> GetProject(int id)
        {
            var project = await _context.Projects
                .Include(p => p.ProjectTechnologies)
                    .ThenInclude(pt => pt.Technology)
                .Include(p => p.ProjectImages)
                .FirstOrDefaultAsync(p => p.Id == id);

            if (project == null)
            {
                return NotFound();
            }

            var projectDto = _mapper.Map<ProjectDto>(project);
            return Ok(projectDto);
        }

        [HttpPost]
        public async Task<ActionResult<ProjectDto>> CreateProject([FromBody] CreateProjectDto createProjectDto)
        {
            var project = _mapper.Map<Project>(createProjectDto);
            project.CreatedAt = DateTime.UtcNow;

            await _projectRepository.AddAsync(project);
            await _projectRepository.SaveChangesAsync();

            // Add technologies
            if (createProjectDto.TechnologyIds != null && createProjectDto.TechnologyIds.Any())
            {
                foreach (var techId in createProjectDto.TechnologyIds)
                {
                    var projectTechnology = new ProjectTechnology
                    {
                        ProjectId = project.Id,
                        TechnologyId = techId
                    };
                    await _projectTechnologyRepository.AddAsync(projectTechnology);
                }
                await _projectTechnologyRepository.SaveChangesAsync();
            }

            // Reload with navigation properties
            project = await _context.Projects
                .Include(p => p.ProjectTechnologies)
                    .ThenInclude(pt => pt.Technology)
                .Include(p => p.ProjectImages)
                .FirstOrDefaultAsync(p => p.Id == project.Id);

            var projectDto = _mapper.Map<ProjectDto>(project);
            return CreatedAtAction(nameof(GetProject), new { id = projectDto.Id }, projectDto);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<ProjectDto>> UpdateProject(int id, [FromBody] UpdateProjectDto updateProjectDto)
        {
            var project = await _projectRepository.GetByIdAsync(id);
            if (project == null)
            {
                return NotFound();
            }

            _mapper.Map(updateProjectDto, project);
            project.UpdatedAt = DateTime.UtcNow;

            _projectRepository.Update(project);
            await _projectRepository.SaveChangesAsync();

            // Update technologies
            var existingTechnologies = await _projectTechnologyRepository.FindAsync(pt => pt.ProjectId == id);
            await _projectTechnologyRepository.DeleteRangeAsync(existingTechnologies);

            if (updateProjectDto.TechnologyIds != null && updateProjectDto.TechnologyIds.Any())
            {
                foreach (var techId in updateProjectDto.TechnologyIds)
                {
                    var projectTechnology = new ProjectTechnology
                    {
                        ProjectId = project.Id,
                        TechnologyId = techId
                    };
                    await _projectTechnologyRepository.AddAsync(projectTechnology);
                }
            }
            await _projectTechnologyRepository.SaveChangesAsync();

            // Reload with navigation properties
            project = await _context.Projects
                .Include(p => p.ProjectTechnologies)
                    .ThenInclude(pt => pt.Technology)
                .Include(p => p.ProjectImages)
                .FirstOrDefaultAsync(p => p.Id == project.Id);

            var projectDto = _mapper.Map<ProjectDto>(project);
            return Ok(projectDto);
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteProject(int id)
        {
            var project = await _projectRepository.GetByIdAsync(id);
            if (project == null)
            {
                return NotFound();
            }

            // Delete related technologies and images
            var projectTechnologies = await _projectTechnologyRepository.FindAsync(pt => pt.ProjectId == id);
            await _projectTechnologyRepository.DeleteRangeAsync(projectTechnologies);

            var projectImages = await _projectImageRepository.FindAsync(pi => pi.ProjectId == id);
            await _projectImageRepository.DeleteRangeAsync(projectImages);

            await _projectRepository.DeleteAsync(project);
            await _projectRepository.SaveChangesAsync();

            return NoContent();
        }

        [HttpPost("{id}/images")]
        public async Task<ActionResult<ProjectImageDto>> AddProjectImage(int id, [FromBody] CreateProjectImageDto createProjectImageDto)
        {
            var project = await _projectRepository.GetByIdAsync(id);
            if (project == null)
            {
                return NotFound();
            }

            var projectImage = _mapper.Map<ProjectImage>(createProjectImageDto);
            projectImage.ProjectId = id;

            await _projectImageRepository.AddAsync(projectImage);
            await _projectImageRepository.SaveChangesAsync();

            var projectImageDto = _mapper.Map<ProjectImageDto>(projectImage);
            return Ok(projectImageDto);
        }

        [HttpDelete("{projectId}/images/{imageId}")]
        public async Task<ActionResult> DeleteProjectImage(int projectId, int imageId)
        {
            var projectImage = await _projectImageRepository.GetByIdAsync(imageId);
            if (projectImage == null || projectImage.ProjectId != projectId)
            {
                return NotFound();
            }

            await _projectImageRepository.DeleteAsync(projectImage);
            await _projectImageRepository.SaveChangesAsync();

            return NoContent();
        }

        [HttpGet("technologies")]
        [AllowAnonymous]
        public async Task<ActionResult<List<TechnologyDto>>> GetTechnologies()
        {
            var technologies = await _technologyRepository.GetAllAsync();
            var technologyDtos = _mapper.Map<List<TechnologyDto>>(technologies);
            return Ok(technologyDtos);
        }

        [HttpPost("technologies")]
        public async Task<ActionResult<TechnologyDto>> CreateTechnology([FromBody] CreateTechnologyDto createTechnologyDto)
        {
            var technology = _mapper.Map<Technology>(createTechnologyDto);
            await _technologyRepository.AddAsync(technology);
            await _technologyRepository.SaveChangesAsync();

            var technologyDto = _mapper.Map<TechnologyDto>(technology);
            return Ok(technologyDto);
        }
    }
}
