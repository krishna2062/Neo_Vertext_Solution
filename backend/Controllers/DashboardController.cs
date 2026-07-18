using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using backend.DTOs;
using backend.Data;
using backend.Models;

namespace backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class DashboardController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public DashboardController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet("stats")]
        public async Task<ActionResult<DashboardStatsDto>> GetStats()
        {
            var stats = new DashboardStatsDto
            {
                TotalUsers = await _context.Users.CountAsync(),
                ActiveUsers = await _context.Users.CountAsync(u => u.IsActive),
                TotalProjects = await _context.Projects.CountAsync(),
                PublishedProjects = await _context.Projects.CountAsync(p => p.Status == ProjectStatus.Published),
                TotalServices = await _context.Services.CountAsync(),
                PublishedServices = await _context.Services.CountAsync(s => s.Status == ServiceStatus.Published),
                TotalBlogs = await _context.Blogs.CountAsync(),
                PublishedBlogs = await _context.Blogs.CountAsync(b => b.Status == BlogStatus.Published),
                TotalOrders = await _context.Orders.CountAsync(),
                PendingOrders = await _context.Orders.CountAsync(o => o.Status == OrderStatus.Pending),
                CompletedOrders = await _context.Orders.CountAsync(o => o.Status == OrderStatus.Completed),
                TotalMessages = await _context.Messages.CountAsync(),
                UnreadMessages = await _context.Messages.CountAsync(m => !m.IsRead),
                TotalClients = await _context.Clients.CountAsync(),
                TotalRevenue = await _context.Orders.Where(o => o.Status == OrderStatus.Completed).SumAsync(o => o.Total),
                TotalTeamMembers = await _context.TeamMembers.CountAsync()
            };

            return Ok(stats);
        }

        [HttpGet("recent-activities")]
        public async Task<ActionResult<List<RecentActivityDto>>> GetRecentActivities()
        {
            var activities = new List<RecentActivityDto>();

            // Recent projects
            var recentProjects = await _context.Projects
                .OrderByDescending(p => p.CreatedAt)
                .Take(5)
                .Select(p => new RecentActivityDto
                {
                    Id = p.Id,
                    Type = "Project",
                    Description = $"New project created: {p.Title}",
                    CreatedAt = p.CreatedAt
                })
                .ToListAsync();

            activities.AddRange(recentProjects);

            // Recent blogs
            var recentBlogs = await _context.Blogs
                .OrderByDescending(b => b.CreatedAt)
                .Take(5)
                .Select(b => new RecentActivityDto
                {
                    Id = b.Id,
                    Type = "Blog",
                    Description = $"New blog published: {b.Title}",
                    CreatedAt = b.CreatedAt
                })
                .ToListAsync();

            activities.AddRange(recentBlogs);

            // Recent orders
            var recentOrders = await _context.Orders
                .OrderByDescending(o => o.CreatedAt)
                .Take(5)
                .Select(o => new RecentActivityDto
                {
                    Id = o.Id,
                    Type = "Order",
                    Description = $"New order received: {o.OrderNumber}",
                    CreatedAt = o.CreatedAt
                })
                .ToListAsync();

            activities.AddRange(recentOrders);

            return Ok(activities.OrderByDescending(a => a.CreatedAt).Take(10).ToList());
        }

        [HttpGet("revenue-chart")]
        public async Task<ActionResult<List<RevenueChartDto>>> GetRevenueChart()
        {
            var revenueData = await _context.Orders
                .Where(o => o.Status == OrderStatus.Completed && o.CreatedAt >= DateTime.UtcNow.AddMonths(-12))
                .GroupBy(o => new { o.CreatedAt.Year, o.CreatedAt.Month })
                .Select(g => new RevenueChartDto
                {
                    Month = $"{g.Key.Year}-{g.Key.Month:00}",
                    Revenue = g.Sum(o => o.Total)
                })
                .OrderBy(x => x.Month)
                .ToListAsync();

            return Ok(revenueData);
        }

        [HttpGet("project-status-chart")]
        public async Task<ActionResult<List<ChartDataDto>>> GetProjectStatusChart()
        {
            var projectData = await _context.Projects
                .GroupBy(p => p.Status)
                .Select(g => new ChartDataDto
                {
                    Label = g.Key.ToString(),
                    Value = g.Count()
                })
                .ToListAsync();

            return Ok(projectData);
        }

        [HttpGet("service-status-chart")]
        public async Task<ActionResult<List<ChartDataDto>>> GetServiceStatusChart()
        {
            var serviceData = await _context.Services
                .GroupBy(s => s.Status)
                .Select(g => new ChartDataDto
                {
                    Label = g.Key.ToString(),
                    Value = g.Count()
                })
                .ToListAsync();

            return Ok(serviceData);
        }
    }
}
