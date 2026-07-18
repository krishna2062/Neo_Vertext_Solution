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
    public class OrdersController : ControllerBase
    {
        private readonly IRepository<Order> _orderRepository;
        private readonly IRepository<OrderItem> _orderItemRepository;
        private readonly ApplicationDbContext _context;
        private readonly IMapper _mapper;

        public OrdersController(
            IRepository<Order> orderRepository,
            IRepository<OrderItem> orderItemRepository,
            ApplicationDbContext context,
            IMapper mapper)
        {
            _orderRepository = orderRepository;
            _orderItemRepository = orderItemRepository;
            _context = context;
            _mapper = mapper;
        }

        [HttpGet]
        public async Task<ActionResult<List<OrderDto>>> GetOrders(
            [FromQuery] int page = 1,
            [FromQuery] int pageSize = 10,
            [FromQuery] OrderStatus? status = null,
            [FromQuery] PaymentStatus? paymentStatus = null)
        {
            var query = _context.Orders
                .Include(o => o.OrderItems)
                .AsQueryable();

            if (status.HasValue)
            {
                query = query.Where(o => o.Status == status.Value);
            }

            if (paymentStatus.HasValue)
            {
                query = query.Where(o => o.PaymentStatus == paymentStatus.Value);
            }

            var orders = await query
                .OrderByDescending(o => o.CreatedAt)
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();

            var orderDtos = _mapper.Map<List<OrderDto>>(orders);

            return Ok(orderDtos);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<OrderDto>> GetOrder(int id)
        {
            var order = await _context.Orders
                .Include(o => o.OrderItems)
                .FirstOrDefaultAsync(o => o.Id == id);

            if (order == null)
            {
                return NotFound();
            }

            var orderDto = _mapper.Map<OrderDto>(order);
            return Ok(orderDto);
        }

        [HttpPost]
        [AllowAnonymous]
        public async Task<ActionResult<OrderDto>> CreateOrder([FromBody] CreateOrderDto createOrderDto)
        {
            var order = _mapper.Map<Order>(createOrderDto);
            order.OrderNumber = GenerateOrderNumber();
            order.CreatedAt = DateTime.UtcNow;
            order.Status = OrderStatus.Pending;
            order.PaymentStatus = PaymentStatus.Pending;

            await _orderRepository.AddAsync(order);
            await _orderRepository.SaveChangesAsync();

            // Add order items
            if (createOrderDto.Items != null && createOrderDto.Items.Any())
            {
                foreach (var itemDto in createOrderDto.Items)
                {
                    var orderItem = _mapper.Map<OrderItem>(itemDto);
                    orderItem.OrderId = order.Id;
                    orderItem.UnitPrice = itemDto.UnitPrice;
                    orderItem.TotalPrice = itemDto.UnitPrice * itemDto.Quantity;
                    await _orderItemRepository.AddAsync(orderItem);
                }
                await _orderItemRepository.SaveChangesAsync();
            }

            // Recalculate totals
            order.Subtotal = createOrderDto.Items?.Sum(i => i.UnitPrice * i.Quantity) ?? 0;
            order.Tax = order.Subtotal * 0.1m; // 10% tax
            order.Total = order.Subtotal + order.Tax + (order.ShippingCost - 0m) - (order.Discount - 0m);



            _orderRepository.Update(order);
            await _orderRepository.SaveChangesAsync();

            // Reload with items
            order = await _context.Orders
                .Include(o => o.OrderItems)
                .FirstOrDefaultAsync(o => o.Id == order.Id);

            var orderDto = _mapper.Map<OrderDto>(order);
            return CreatedAtAction(nameof(GetOrder), new { id = orderDto.Id }, orderDto);
        }

        [HttpPut("{id}/status")]
        public async Task<ActionResult<OrderDto>> UpdateOrderStatus(int id, [FromBody] UpdateOrderStatusDto updateOrderStatusDto)
        {
            var order = await _orderRepository.GetByIdAsync(id);
            if (order == null)
            {
                return NotFound();
            }

            order.Status = updateOrderStatusDto.Status;
            order.UpdatedAt = DateTime.UtcNow;

            _orderRepository.Update(order);
            await _orderRepository.SaveChangesAsync();

            var orderDto = _mapper.Map<OrderDto>(order);
            return Ok(orderDto);
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteOrder(int id)
        {
            var order = await _orderRepository.GetByIdAsync(id);
            if (order == null)
            {
                return NotFound();
            }

            // Delete order items
            var orderItems = await _orderItemRepository.FindAsync(oi => oi.OrderId == id);
            await _orderItemRepository.DeleteRangeAsync(orderItems);

            await _orderRepository.DeleteAsync(order);
            await _orderRepository.SaveChangesAsync();

            return NoContent();
        }

        private string GenerateOrderNumber()
        {
            return $"ORD-{DateTime.UtcNow:yyyyMMdd}-{new Random().Next(1000, 9999)}";
        }
    }
}
