using Al_Falaax_School_Managment.models;
using Microsoft.Data.SqlClient;
using System.Data;

namespace Al_Falaax_School_Managment.data
{
    public class EnrollmentData
    {
        String connection =
@"Data Source=DESKTOP-NKP7LT2;
Initial Catalog=AlFalaaxSchoolDB;
Integrated Security=True;
TrustServerCertificate=True";

        // Get All Enrollments
        public List<object> GetEnrollments()
        {
            List<object> enrollments = new();

            using SqlConnection conn = new SqlConnection(connection);

            string query = @"
        SELECT 
            e.EnrollmentId,
            e.EnrollmentDate,
            e.Statuses,
            s.FullName AS StudentName,
            c.ClassName AS ClassName
        FROM Enrollments e
        INNER JOIN Students s ON e.StudentId = s.StudentId
        INNER JOIN Classes c ON e.ClassId = c.ClassId
    ";

            SqlDataAdapter da = new SqlDataAdapter(query, conn);

            DataTable dt = new DataTable();
            da.Fill(dt);

            foreach (DataRow item in dt.Rows)
            {
                enrollments.Add(new
                {
                    EnrollmentId = Convert.ToInt32(item["EnrollmentId"]),
                    StudentName = item["StudentName"].ToString(),
                    ClassName = item["ClassName"].ToString(),
                    EnrollmentDate = Convert.ToDateTime(item["EnrollmentDate"]),
                    Statuses = item["Statuses"].ToString()
                });
            }

            return enrollments;
        }

        // Insert Enrollment
        public string InsertEnrollment(EnrollmntModel add)
        {
            using SqlConnection conn = new SqlConnection(connection);
            conn.Open();

            // check student
            SqlCommand cmd = new SqlCommand(
                "SELECT COUNT(*) FROM Students WHERE StudentId=@StudentId", conn);

            cmd.Parameters.AddWithValue("@StudentId", add.StudentId);

            if ((int)cmd.ExecuteScalar() == 0)
                return "Student not found.";

            // check class
            cmd = new SqlCommand(
                "SELECT COUNT(*) FROM Classes WHERE ClassId=@ClassId", conn);

            cmd.Parameters.AddWithValue("@ClassId", add.ClassId);

            if ((int)cmd.ExecuteScalar() == 0)
                return "Class not found.";

            // INSERT (NO EnrollmentId ❌)
            string query = @"
        INSERT INTO Enrollments (StudentId, ClassId, EnrollmentDate, Statuses)
        VALUES (@StudentId, @ClassId, @Date, @Status)";

            cmd = new SqlCommand(query, conn);

            cmd.Parameters.AddWithValue("@StudentId", add.StudentId);
            cmd.Parameters.AddWithValue("@ClassId", add.ClassId);
            cmd.Parameters.AddWithValue("@Date", add.EnrollmentDate);
            cmd.Parameters.AddWithValue("@Status", add.Statuses ?? "Enrolled");

            cmd.ExecuteNonQuery();

            return "Enrollment Added Successfully.";
        }

        // Update Enrollment
        public string UpdateEnrollment(EnrollmntModel update)
        {
            using SqlConnection conn = new SqlConnection(connection);

            string query = @"
        UPDATE Enrollments
        SET StudentId=@StudentId,
            ClassId=@ClassId,
            EnrollmentDate=@Date,
            Statuses=@Status
        WHERE EnrollmentId=@Id";

            SqlCommand cmd = new SqlCommand(query, conn);

            cmd.Parameters.AddWithValue("@Id", update.EnrollmentId);
            cmd.Parameters.AddWithValue("@StudentId", update.StudentId);
            cmd.Parameters.AddWithValue("@ClassId", update.ClassId);
            cmd.Parameters.AddWithValue("@Date", update.EnrollmentDate);
            cmd.Parameters.AddWithValue("@Status", update.Statuses ?? "Enrolled");

            conn.Open();

            int rows = cmd.ExecuteNonQuery();
            return rows > 0 ? "Enrollment updated successfully." : "Enrollment not found.";
        }

        // Delete Enrollment
        public string DeleteEnrollment(int id)
        {
            SqlConnection conn =
                new SqlConnection(connection);

            string query =
                "DELETE FROM Enrollments WHERE EnrollmentId=@Id";

            SqlCommand cmd =
                new SqlCommand(query, conn);

            cmd.Parameters.AddWithValue("@Id", id);

            conn.Open();

            int rows = cmd.ExecuteNonQuery();

            conn.Close();

            if (rows > 0)
                return "Enrollment deleted successfully.";

            return "Enrollment not found.";
        }
    }
}
