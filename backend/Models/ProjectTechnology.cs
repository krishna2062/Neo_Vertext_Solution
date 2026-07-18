using System.ComponentModel.DataAnnotations;

namespace backend.Models
{
    public class ProjectTechnology
    {
        [Key]
        public int Id { get; set; }

        public int ProjectId { get; set; }

        public int TechnologyId { get; set; }

        // Navigation properties
        public virtual Project Project { get; set; } = null!;
        public virtual Technology Technology { get; set; } = null!;
    }
}
