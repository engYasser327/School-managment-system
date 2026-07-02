namespace Al_Falaax_School_Managment.models
{
    public class EnrollmntModel
    {
        public int EnrollmentId { get; set; }
        public int StudentId { get; set; }
        public int ClassId { get; set; }
        public DateTime EnrollmentDate { get; set; }
        public string Statuses { get; set; }
    }
}
