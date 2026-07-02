using System.ComponentModel.DataAnnotations;

namespace Al_Falaax_School_Managment.models
{
    public class TeacherModel
    {

        public int TeacherId { get; set; }

        [Required]
        public string FullName { get; set; }

        [EmailAddress]
        public string Email { get; set; }

        public string Phone { get; set; }

        public string Specialization { get; set; }
    }
}
