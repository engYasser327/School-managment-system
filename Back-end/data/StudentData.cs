using Al_Falaax_School_Managment.models;
using Microsoft.Data.SqlClient;

namespace Al_Falaax_School_Managment.data
{
    public class StudentData
    {
        private readonly string connection =
@"Data Source=DESKTOP-NKP7LT2;
Initial Catalog=AlFalaaxSchoolDB;
Integrated Security=True;
TrustServerCertificate=True";

        // ===========================
        // GET ALL STUDENTS
        // ===========================
        public List<StudentModel> GetStudents()
        {
            List<StudentModel> students = new();

            using (SqlConnection conn = new SqlConnection(connection))
            {
                string query = @"
                SELECT
                    s.StudentId,
                    s.FullName,
                    s.Email,
                    s.Phone,
                    s.Gender,
                    s.Statuses,
                    s.ClassId,
                    c.ClassName
                FROM Students s
                INNER JOIN Classes c
                    ON s.ClassId = c.ClassId";

                SqlCommand cmd = new SqlCommand(query, conn);

                conn.Open();

                SqlDataReader reader = cmd.ExecuteReader();

                while (reader.Read())
                {
                    students.Add(new StudentModel
                    {
                        StudentId = Convert.ToInt32(reader["StudentId"]),
                        FullName = reader["FullName"].ToString(),
                        Email = reader["Email"].ToString(),
                        Phone = reader["Phone"].ToString(),
                        Gender = reader["Gender"].ToString(),
                        statuses = reader["Statuses"].ToString(),
                        ClassId = Convert.ToInt32(reader["ClassId"]),
                        ClassName = reader["ClassName"].ToString()
                    });
                }
            }

            return students;
        }

        // ===========================
        // INSERT STUDENT
        // ===========================
        public string InsertStudent(CreateStudentModel add)
        {
            try
            {
                using (SqlConnection conn = new SqlConnection(connection))
                {
                    conn.Open();

                    string checkQuery =
                        "SELECT COUNT(*) FROM Students WHERE Email=@Email";

                    SqlCommand checkCmd =
                        new SqlCommand(checkQuery, conn);

                    checkCmd.Parameters.AddWithValue("@Email", add.Email);

                    int count = (int)checkCmd.ExecuteScalar();

                    if (count > 0)
                        return "Student already exists.";

                    string query = @"
                    INSERT INTO Students
                    (
                        FullName,
                        Email,
                        Phone,
                        Gender,
                        Statuses,
                        ClassId
                    )
                    VALUES
                    (
                        @FullName,
                        @Email,
                        @Phone,
                        @Gender,
                        @Statuses,
                        @ClassId
                    )";

                    SqlCommand cmd = new SqlCommand(query, conn);

                    cmd.Parameters.AddWithValue("@FullName", add.FullName);
                    cmd.Parameters.AddWithValue("@Email", add.Email);
                    cmd.Parameters.AddWithValue("@Phone", add.Phone);
                    cmd.Parameters.AddWithValue("@Gender", add.Gender);
                    cmd.Parameters.AddWithValue("@Statuses", add.statuses);
                    cmd.Parameters.AddWithValue("@ClassId", add.ClassId);

                    cmd.ExecuteNonQuery();

                    return "Student Added Successfully.";
                }
            }
            catch (Exception ex)
            {
                return ex.Message;
            }
        }

        // ===========================
        // UPDATE STUDENT
        // ===========================
        public string UpdateStudent(CreateStudentModel update)
        {
            try
            {
                using (SqlConnection conn = new SqlConnection(connection))
                {
                    string query = @"
                    UPDATE Students
                    SET
                        FullName=@FullName,
                        Email=@Email,
                        Phone=@Phone,
                        Gender=@Gender,
                        Statuses=@Statuses,
                        ClassId=@ClassId
                    WHERE StudentId=@StudentId";

                    SqlCommand cmd = new SqlCommand(query, conn);

                    cmd.Parameters.AddWithValue("@StudentId", update.StudentId);
                    cmd.Parameters.AddWithValue("@FullName", update.FullName);
                    cmd.Parameters.AddWithValue("@Email", update.Email);
                    cmd.Parameters.AddWithValue("@Phone", update.Phone);
                    cmd.Parameters.AddWithValue("@Gender", update.Gender);
                    cmd.Parameters.AddWithValue("@Statuses", update.statuses);
                    cmd.Parameters.AddWithValue("@ClassId", update.ClassId);

                    conn.Open();

                    int rows = cmd.ExecuteNonQuery();

                    return rows > 0
                        ? "Student updated successfully."
                        : "Student not found.";
                }
            }
            catch (Exception ex)
            {
                return ex.Message;
            }
        }

        // ===========================
        // DELETE STUDENT
        // ===========================
        public string DeleteStudent(int studentId)
        {
            try
            {
                using (SqlConnection conn = new SqlConnection(connection))
                {
                    conn.Open();

                    string checkQuery =
                        "SELECT COUNT(*) FROM Students WHERE StudentId=@StudentId";

                    SqlCommand checkCmd =
                        new SqlCommand(checkQuery, conn);

                    checkCmd.Parameters.AddWithValue("@StudentId", studentId);

                    int count = (int)checkCmd.ExecuteScalar();

                    if (count == 0)
                        return "Student not found.";

                    string deleteEnrollments =
                        "DELETE FROM Enrollments WHERE StudentId=@StudentId";

                    SqlCommand enrollCmd =
                        new SqlCommand(deleteEnrollments, conn);

                    enrollCmd.Parameters.AddWithValue("@StudentId", studentId);

                    enrollCmd.ExecuteNonQuery();

                    string deleteStudent =
                        "DELETE FROM Students WHERE StudentId=@StudentId";

                    SqlCommand studentCmd =
                        new SqlCommand(deleteStudent, conn);

                    studentCmd.Parameters.AddWithValue("@StudentId", studentId);

                    studentCmd.ExecuteNonQuery();

                    return "Student deleted successfully.";
                }
            }
            catch (Exception ex)
            {
                return ex.Message;
            }
        }
    }
}