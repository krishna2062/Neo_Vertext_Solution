using System.ComponentModel.DataAnnotations;
using backend.Models;

namespace backend.DTOs
{
    public class OrderDto
    {
        public int Id { get; set; }
        public string OrderNumber { get; set; } = string.Empty;
        public string CustomerName { get; set; } = string.Empty;
        public string? CustomerEmail { get; set; }
        public string? CustomerPhone { get; set; }
        public string? ShippingAddress { get; set; }
        public string? BillingAddress { get; set; }
        public decimal Subtotal { get; set; }
        public decimal Tax { get; set; }
        public decimal ShippingCost { get; set; }
        public decimal Discount { get; set; }
        public decimal Total { get; set; }
        public string? CouponCode { get; set; }
        public string? Notes { get; set; }
        public OrderStatus Status { get; set; }
        public PaymentStatus PaymentStatus { get; set; }
        public string? PaymentMethod { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime? UpdatedAt { get; set; }
        public DateTime? CompletedAt { get; set; }
        public List<OrderItemDto> OrderItems { get; set; } = new();
    }

    public class CreateOrderDto
    {
        // Backward-compatible alias expected by existing OrdersController
        public List<CreateOrderItemDto> Items { get => OrderItems; set => OrderItems = value; }

        [Required]
        [MaxLength(50)]
        public string OrderNumber { get; set; } = string.Empty;


        [Required]
        [MaxLength(255)]
        public string CustomerName { get; set; } = string.Empty;

        [MaxLength(255)]
        public string? CustomerEmail { get; set; }

        [MaxLength(20)]
        public string? CustomerPhone { get; set; }

        public string? ShippingAddress { get; set; }

        public string? BillingAddress { get; set; }

        public decimal Subtotal { get; set; }

        public decimal Tax { get; set; }

        public decimal ShippingCost { get; set; }

        public decimal Discount { get; set; }

        public decimal Total { get; set; }

        [MaxLength(50)]
        public string? CouponCode { get; set; }

        [MaxLength(500)]
        public string? Notes { get; set; }

        public OrderStatus Status { get; set; } = OrderStatus.Pending;

        public PaymentStatus PaymentStatus { get; set; } = PaymentStatus.Pending;

        [MaxLength(500)]
        public string? PaymentMethod { get; set; }

        public List<CreateOrderItemDto> OrderItems { get; set; } = new();
    }

    public class UpdateOrderDto
    {
        [Required]
        [MaxLength(255)]
        public string CustomerName { get; set; } = string.Empty;

        [MaxLength(255)]
        public string? CustomerEmail { get; set; }

        [MaxLength(20)]
        public string? CustomerPhone { get; set; }

        public string? ShippingAddress { get; set; }

        public string? BillingAddress { get; set; }

        public decimal Subtotal { get; set; }

        public decimal Tax { get; set; }

        public decimal ShippingCost { get; set; }

        public decimal Discount { get; set; }

        public decimal Total { get; set; }

        [MaxLength(50)]
        public string? CouponCode { get; set; }

        [MaxLength(500)]
        public string? Notes { get; set; }

        public OrderStatus Status { get; set; }

        public PaymentStatus PaymentStatus { get; set; }

        [MaxLength(500)]
        public string? PaymentMethod { get; set; }
    }

    public class OrderItemDto
    {
        public int Id { get; set; }
        public int OrderId { get; set; }
        public string ProductName { get; set; } = string.Empty;
        public string? ProductDescription { get; set; }
        public string? ImageUrl { get; set; }
        public int Quantity { get; set; }
        public decimal UnitPrice { get; set; }
        public decimal TotalPrice { get; set; }
    }

    public class CreateOrderItemDto
    {
        [Required]
        [MaxLength(255)]
        public string ProductName { get; set; } = string.Empty;

        [MaxLength(500)]
        public string? ProductDescription { get; set; }

        [MaxLength(500)]
        public string? ImageUrl { get; set; }

        [Required]
        public int Quantity { get; set; }

        [Required]
        public decimal UnitPrice { get; set; }
    }

    public class UpdateOrderStatusDto
    {
        [Required]
        public OrderStatus Status { get; set; }
    }

    public class UpdatePaymentStatusDto
    {
        [Required]
        public PaymentStatus PaymentStatus { get; set; }
    }
}
