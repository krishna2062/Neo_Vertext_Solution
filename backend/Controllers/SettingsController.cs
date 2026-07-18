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
    public class SettingsController : ControllerBase
    {
        private readonly IRepository<Setting> _settingRepository;
        private readonly IMapper _mapper;

        public SettingsController(
            IRepository<Setting> settingRepository,
            IMapper mapper)
        {
            _settingRepository = settingRepository;
            _mapper = mapper;
        }

        [HttpGet]
        [AllowAnonymous]
        public async Task<ActionResult<List<SettingDto>>> GetSettings()
        {
            var settings = await _settingRepository.GetAllAsync();
            var settingDtos = _mapper.Map<List<SettingDto>>(settings);
            return Ok(settingDtos);
        }

        [HttpGet("{key}")]
        [AllowAnonymous]
        public async Task<ActionResult<SettingDto>> GetSetting(string key)
        {
            var setting = (await _settingRepository.FindAsync(s => s.Key == key)).FirstOrDefault();
            if (setting == null)
            {
                return NotFound();
            }

            var settingDto = _mapper.Map<SettingDto>(setting);
            return Ok(settingDto);
        }

        [HttpPost]
        public async Task<ActionResult<SettingDto>> CreateSetting([FromBody] CreateSettingDto createSettingDto)
        {
            // Check if setting already exists
            var existingSetting = (await _settingRepository.FindAsync(s => s.Key == createSettingDto.Key)).FirstOrDefault();
            if (existingSetting != null)
            {
                return BadRequest(new { message = "Setting with this key already exists." });
            }

            var setting = _mapper.Map<Setting>(createSettingDto);
            setting.CreatedAt = DateTime.UtcNow;

            await _settingRepository.AddAsync(setting);
            await _settingRepository.SaveChangesAsync();

            var settingDto = _mapper.Map<SettingDto>(setting);
            return CreatedAtAction(nameof(GetSetting), new { key = settingDto.Key }, settingDto);
        }

        [HttpPut("{key}")]
        public async Task<ActionResult<SettingDto>> UpdateSetting(string key, [FromBody] UpdateSettingDto updateSettingDto)
        {
            var setting = (await _settingRepository.FindAsync(s => s.Key == key)).FirstOrDefault();
            if (setting == null)
            {
                return NotFound();
            }

            _mapper.Map(updateSettingDto, setting);
            setting.UpdatedAt = DateTime.UtcNow;

            _settingRepository.Update(setting);
            await _settingRepository.SaveChangesAsync();

            var settingDto = _mapper.Map<SettingDto>(setting);
            return Ok(settingDto);
        }

        [HttpDelete("{key}")]
        public async Task<ActionResult> DeleteSetting(string key)
        {
            var setting = (await _settingRepository.FindAsync(s => s.Key == key)).FirstOrDefault();
            if (setting == null)
            {
                return NotFound();
            }

            await _settingRepository.DeleteAsync(setting);
            await _settingRepository.SaveChangesAsync();

            return NoContent();
        }
    }
}
