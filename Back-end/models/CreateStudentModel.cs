namespace Al_Falaax_School_Managment.models
{
    public class CreateStudentModel
    {
        public int StudentId { get; set; }
        public string FullName { get; set; }
            public string Email { get; set; }
            public string Phone { get; set; }
            public string Gender { get; set; }
            public string statuses { get; set; }
            public int ClassId { get; set; }
        
    }
}
