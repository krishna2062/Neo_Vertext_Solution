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
    public class ClientsController : ControllerBase
    {
        private readonly IRepository<Client> _clientRepository;
        private readonly IMapper _mapper;

        public ClientsController(
            IRepository<Client> clientRepository,
            IMapper mapper)
        {
            _clientRepository = clientRepository;
            _mapper = mapper;
        }

        [HttpGet]
        [AllowAnonymous]
        public async Task<ActionResult<List<ClientDto>>> GetClients(
            [FromQuery] int page = 1,
            [FromQuery] int pageSize = 10,
            [FromQuery] string? search = null)
        {
            var query = await _clientRepository.GetAllAsync();

            if (!string.IsNullOrEmpty(search))
            {
                query = query.Where(c => c.Name.Contains(search) || 
                                        (c.CompanyName != null && c.CompanyName.Contains(search)));
            }

            var clients = query
                .OrderByDescending(c => c.CreatedAt)
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .ToList();

            var clientDtos = _mapper.Map<List<ClientDto>>(clients);

            return Ok(clientDtos);
        }

        [HttpGet("{id}")]
        [AllowAnonymous]
        public async Task<ActionResult<ClientDto>> GetClient(int id)
        {
            var client = await _clientRepository.GetByIdAsync(id);
            if (client == null)
            {
                return NotFound();
            }

            var clientDto = _mapper.Map<ClientDto>(client);
            return Ok(clientDto);
        }

        [HttpPost]
        public async Task<ActionResult<ClientDto>> CreateClient([FromBody] CreateClientDto createClientDto)
        {
            var client = _mapper.Map<Client>(createClientDto);
            client.CreatedAt = DateTime.UtcNow;

            await _clientRepository.AddAsync(client);
            await _clientRepository.SaveChangesAsync();

            var clientDto = _mapper.Map<ClientDto>(client);
            return CreatedAtAction(nameof(GetClient), new { id = clientDto.Id }, clientDto);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<ClientDto>> UpdateClient(int id, [FromBody] UpdateClientDto updateClientDto)
        {
            var client = await _clientRepository.GetByIdAsync(id);
            if (client == null)
            {
                return NotFound();
            }

            _mapper.Map(updateClientDto, client);
            client.UpdatedAt = DateTime.UtcNow;

            _clientRepository.Update(client);
            await _clientRepository.SaveChangesAsync();

            var clientDto = _mapper.Map<ClientDto>(client);
            return Ok(clientDto);
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteClient(int id)
        {
            var client = await _clientRepository.GetByIdAsync(id);
            if (client == null)
            {
                return NotFound();
            }

            await _clientRepository.DeleteAsync(client);
            await _clientRepository.SaveChangesAsync();

            return NoContent();
        }
    }
}
