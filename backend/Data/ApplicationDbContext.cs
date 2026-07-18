 using Microsoft.EntityFrameworkCore;
using backend.Models;

namespace backend.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<User> Users { get; set; }
        public DbSet<Role> Roles { get; set; }
        public DbSet<UserRole> UserRoles { get; set; }
        public DbSet<RefreshToken> RefreshTokens { get; set; }
        public DbSet<TeamMember> TeamMembers { get; set; }
        public DbSet<Project> Projects { get; set; }
        public DbSet<Technology> Technologies { get; set; }
        public DbSet<ProjectTechnology> ProjectTechnologies { get; set; }
        public DbSet<ProjectImage> ProjectImages { get; set; }
        public DbSet<Service> Services { get; set; }
        public DbSet<Client> Clients { get; set; }
        public DbSet<Blog> Blogs { get; set; }
        public DbSet<BlogComment> BlogComments { get; set; }
        public DbSet<Order> Orders { get; set; }
        public DbSet<OrderItem> OrderItems { get; set; }
        public DbSet<Message> Messages { get; set; }
        public DbSet<ReplyHistory> ReplyHistories { get; set; }
        public DbSet<Notification> Notifications { get; set; }

        public DbSet<Media> Media { get; set; }
        public DbSet<HomepageCMS> HomepageCMS { get; set; }
        public DbSet<Setting> Settings { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // User - UserRole relationship
            modelBuilder.Entity<UserRole>()
                .HasOne(ur => ur.User)
                .WithMany(u => u.UserRoles)
                .HasForeignKey(ur => ur.UserId)
                .OnDelete(DeleteBehavior.Cascade);

            // Role - UserRole relationship
            modelBuilder.Entity<UserRole>()
                .HasOne(ur => ur.Role)
                .WithMany(r => r.UserRoles)
                .HasForeignKey(ur => ur.RoleId)
                .OnDelete(DeleteBehavior.Cascade);

            // User - RefreshToken relationship
            modelBuilder.Entity<RefreshToken>()
                .HasOne(rt => rt.User)
                .WithMany(u => u.RefreshTokens)
                .HasForeignKey(rt => rt.UserId)
                .OnDelete(DeleteBehavior.Cascade);

            // User -> Sent Messages
            modelBuilder.Entity<Message>()
                .HasOne(m => m.Sender)

    .WithMany(u => u.SentMessages)
    .HasForeignKey(m => m.SenderId)
    .OnDelete(DeleteBehavior.NoAction);

// User -> Received Messages
modelBuilder.Entity<Message>()
    .HasOne(m => m.Receiver)
    .WithMany(u => u.ReceivedMessages)
    .HasForeignKey(m => m.ReceiverId)
    .OnDelete(DeleteBehavior.NoAction);
            // ReplyHistory - Message relationship
            modelBuilder.Entity<ReplyHistory>()
                .HasOne(r => r.Message)
                .WithMany(m => m.ReplyHistories)
                .HasForeignKey(r => r.MessageId)
                .OnDelete(DeleteBehavior.Cascade);

            // User - Notification relationship
            modelBuilder.Entity<Notification>()
                .HasOne(n => n.User)
                .WithMany(u => u.Notifications)
                .HasForeignKey(n => n.UserId)
                .OnDelete(DeleteBehavior.Cascade);

            // Project - ProjectTechnology relationship
            modelBuilder.Entity<ProjectTechnology>()
                .HasOne(pt => pt.Project)
                .WithMany(p => p.ProjectTechnologies)
                .HasForeignKey(pt => pt.ProjectId)
                .OnDelete(DeleteBehavior.Cascade);

            // Technology - ProjectTechnology relationship
            modelBuilder.Entity<ProjectTechnology>()
                .HasOne(pt => pt.Technology)
                .WithMany(t => t.ProjectTechnologies)
                .HasForeignKey(pt => pt.TechnologyId)
                .OnDelete(DeleteBehavior.Cascade);

            // Project - ProjectImage relationship
            modelBuilder.Entity<ProjectImage>()
                .HasOne(pi => pi.Project)
                .WithMany(p => p.ProjectImages)
                .HasForeignKey(pi => pi.ProjectId)
                .OnDelete(DeleteBehavior.Cascade);

            // Blog - BlogComment relationship
            modelBuilder.Entity<BlogComment>()
                .HasOne(bc => bc.Blog)
                .WithMany(b => b.Comments)
                .HasForeignKey(bc => bc.BlogId)
                .OnDelete(DeleteBehavior.Cascade);

            // Order - OrderItem relationship
            modelBuilder.Entity<OrderItem>()
                .HasOne(oi => oi.Order)
                .WithMany(o => o.OrderItems)
                .HasForeignKey(oi => oi.OrderId)
                .OnDelete(DeleteBehavior.Cascade);

            // Unique constraints
            modelBuilder.Entity<User>()
                .HasIndex(u => u.Email)
                .IsUnique();

            modelBuilder.Entity<User>()
                .HasIndex(u => u.Username)
                .IsUnique();

            modelBuilder.Entity<Role>()
                .HasIndex(r => r.Name)
                .IsUnique();

            modelBuilder.Entity<Technology>()
                .HasIndex(t => t.Name)
                .IsUnique();

            modelBuilder.Entity<Blog>()
                .HasIndex(b => b.Slug)
                .IsUnique();

            modelBuilder.Entity<Order>()
                .HasIndex(o => o.OrderNumber)
                .IsUnique();

            modelBuilder.Entity<Setting>()
                .HasIndex(s => s.Key)
                .IsUnique();
                // Decimal Precision Configuration
modelBuilder.Entity<Order>()
    .Property(o => o.Discount)
    .HasPrecision(18, 2);

modelBuilder.Entity<Order>()
    .Property(o => o.ShippingCost)
    .HasPrecision(18, 2);

modelBuilder.Entity<Order>()
    .Property(o => o.Subtotal)
    .HasPrecision(18, 2);

modelBuilder.Entity<Order>()
    .Property(o => o.Tax)
    .HasPrecision(18, 2);

modelBuilder.Entity<Order>()
    .Property(o => o.Total)
    .HasPrecision(18, 2);

modelBuilder.Entity<OrderItem>()
    .Property(o => o.UnitPrice)
    .HasPrecision(18, 2);

modelBuilder.Entity<OrderItem>()
    .Property(o => o.TotalPrice)
    .HasPrecision(18, 2);

modelBuilder.Entity<Service>()
    .Property(s => s.Price)
    .HasPrecision(18, 2);

            // Seed data for default roles
           modelBuilder.Entity<Role>().HasData(
    new Role
    {
        Id = 1,
        Name = "Admin",
        Description = "Administrator with full access",
        CreatedAt = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc)
    },
    new Role
    {
        Id = 2,
        Name = "Editor",
        Description = "Content editor with limited access",
        CreatedAt = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc)
    },
    new Role
    {
        Id = 3,
        Name = "User",
        Description = "Regular user with basic access",
        CreatedAt = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc)
    }
);

            // Seed data for default admin user (password will need to be set via API)
           modelBuilder.Entity<User>().HasData(
    new User
    {
        Id = 1,
        Username = "admin",
        Email = "admin@neovertext.com",
        PasswordHash = "CHANGE_THIS_PASSWORD_HASH",
        FirstName = "Admin",
        LastName = "User",
        IsActive = true,
        IsEmailVerified = true,
        CreatedAt = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc)
    }
);

            // Assign admin role to admin user
            modelBuilder.Entity<UserRole>().HasData(
                new UserRole
                {
                    Id = 1,
                    UserId = 1,
                    RoleId = 1,
                     AssignedAt = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc)
                }
            );
        }
    }
}
