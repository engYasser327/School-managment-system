using System.ComponentModel.DataAnnotations;

namespace Al_Falaax_School_Managment.models
{
    public class StudentModel
    {
        public int StudentId { get; set; }

        public string FullName { get; set; }

        public string Email { get; set; }

        public string Phone { get; set; }

        public string Gender { get; set; }

        public string statuses { get; set; }

        public int ClassId { get; set; }

        public string ClassName { get; set; }

    }
}
