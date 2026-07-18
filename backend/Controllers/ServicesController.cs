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
    public class ServicesController : ControllerBase
    {
        private readonly IRepository<Service> _serviceRepository;
        private readonly ApplicationDbContext _context;
        private readonly IMapper _mapper;

        public ServicesController(
            IRepository<Service> serviceRepository,
            ApplicationDbContext context,
            IMapper mapper)
        {
            _serviceRepository = serviceRepository;
            _context = context;
            _mapper = mapper;
        }

        [HttpGet]
        [AllowAnonymous]
        public async Task<ActionResult<List<ServiceDto>>> GetServices(
            [FromQuery] int page = 1,
            [FromQuery] int pageSize = 10,
            [FromQuery] string? search = null,
            [FromQuery] ServiceStatus? status = null)
        {
            var query = _context.Services.AsQueryable();

            if (!string.IsNullOrEmpty(search))
            {
                query = query.Where(s => s.Title.Contains(search) || 
                                        (s.ShortDescription != null && s.ShortDescription.Contains(search)));
            }

            if (status.HasValue)
            {
                query = query.Where(s => s.Status == status.Value);
            }

            var services = await query
                .OrderBy(s => s.DisplayOrder)
                .ThenByDescending(s => s.CreatedAt)
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();

            var serviceDtos = _mapper.Map<List<ServiceDto>>(services);

            return Ok(serviceDtos);
        }

        [HttpGet("{id}")]
        [AllowAnonymous]
        public async Task<ActionResult<ServiceDto>> GetService(int id)
        {
            var service = await _serviceRepository.GetByIdAsync(id);
            if (service == null)
            {
                return NotFound();
            }

            var serviceDto = _mapper.Map<ServiceDto>(service);
            return Ok(serviceDto);
        }

        [HttpPost]
        public async Task<ActionResult<ServiceDto>> CreateService([FromBody] CreateServiceDto createServiceDto)
        {
            var service = _mapper.Map<Service>(createServiceDto);
            service.CreatedAt = DateTime.UtcNow;

            await _serviceRepository.AddAsync(service);
            await _serviceRepository.SaveChangesAsync();

            var serviceDto = _mapper.Map<ServiceDto>(service);
            return CreatedAtAction(nameof(GetService), new { id = serviceDto.Id }, serviceDto);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<ServiceDto>> UpdateService(int id, [FromBody] UpdateServiceDto updateServiceDto)
        {
            var service = await _serviceRepository.GetByIdAsync(id);
            if (service == null)
            {
                return NotFound();
            }

            _mapper.Map(updateServiceDto, service);
            service.UpdatedAt = DateTime.UtcNow;

            _serviceRepository.Update(service);
            await _serviceRepository.SaveChangesAsync();

            var serviceDto = _mapper.Map<ServiceDto>(service);
            return Ok(serviceDto);
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteService(int id)
        {
            var service = await _serviceRepository.GetByIdAsync(id);
            if (service == null)
            {
                return NotFound();
            }

            await _serviceRepository.DeleteAsync(service);
            await _serviceRepository.SaveChangesAsync();

            return NoContent();
        }
    }
}
