using System.ComponentModel.DataAnnotations;

namespace Al_Falaax_School_Managment.models
{
    public class ClassModel
    {
        public int ClassId { get; set; }

        [Required]
        public string ClassName { get; set; }

        [Required]
        public int TeacherId { get; set; }

        public string TeacherName { get; set; }
        public string Room { get; set; }
        public int StudentCount { get; set; }
    }
}
