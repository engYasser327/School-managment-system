using Al_Falaax_School_Managment.models;
using Microsoft.Data.SqlClient;

namespace Al_Falaax_School_Managment.data
{
    public class TeacherData
    {
        private readonly string connection =
@"Data Source=DESKTOP-NKP7LT2;
Initial Catalog=AlFalaaxSchoolDB;
Integrated Security=True;
TrustServerCertificate=True";

        // =========================
        // GET ALL TEACHERS
        // =========================
        public List<TeacherModel> GetTeachers()
        {
            List<TeacherModel> teachers = new();

            using (SqlConnection conn = new SqlConnection(connection))
            {
                string query = "SELECT * FROM Teachers";

                SqlCommand cmd = new SqlCommand(query, conn);

                conn.Open();

                SqlDataReader reader = cmd.ExecuteReader();

                while (reader.Read())
                {
                    teachers.Add(new TeacherModel
                    {
                        TeacherId = Convert.ToInt32(reader["TeacherId"]),
                        FullName = reader["FullName"].ToString(),
                        Email = reader["Email"].ToString(),
                        Phone = reader["Phone"].ToString(),
                        Specialization = reader["Specialization"].ToString()
                    });
                }
            }

            return teachers;
        }

        // =========================
        // INSERT TEACHER (IDENTITY)
        // =========================
        public string InsertTeacher(TeacherModel add)
        {
            try
            {
                using (SqlConnection conn = new SqlConnection(connection))
                {
                    conn.Open();

                    // check duplicate email
                    string checkQuery = "SELECT COUNT(*) FROM Teachers WHERE Email=@Email";
                    SqlCommand checkCmd = new SqlCommand(checkQuery, conn);
                    checkCmd.Parameters.AddWithValue("@Email", add.Email);

                    int count = (int)checkCmd.ExecuteScalar();

                    if (count > 0)
                        return "Teacher already exists (Email duplicate).";

                    string query = @"
                        INSERT INTO Teachers
                        (FullName, Email, Phone, Specialization)
                        VALUES
                        (@FullName, @Email, @Phone, @Specialization)";

                    SqlCommand cmd = new SqlCommand(query, conn);

                    cmd.Parameters.AddWithValue("@FullName", add.FullName);
                    cmd.Parameters.AddWithValue("@Email", add.Email);
                    cmd.Parameters.AddWithValue("@Phone", add.Phone);
                    cmd.Parameters.AddWithValue("@Specialization", add.Specialization);

                    cmd.ExecuteNonQuery();

                    return "Teacher Added Successfully.";
                }
            }
            catch (Exception ex)
            {
                return ex.Message;
            }
        }

        // =========================
        // UPDATE TEACHER
        // =========================
        public string UpdateTeacher(TeacherModel update)
        {
            try
            {
                using (SqlConnection conn = new SqlConnection(connection))
                {
                    string query = @"
                        UPDATE Teachers
                        SET
                            FullName=@FullName,
                            Email=@Email,
                            Phone=@Phone,
                            Specialization=@Specialization
                        WHERE TeacherId=@TeacherId";

                    SqlCommand cmd = new SqlCommand(query, conn);

                    cmd.Parameters.AddWithValue("@TeacherId", update.TeacherId);
                    cmd.Parameters.AddWithValue("@FullName", update.FullName);
                    cmd.Parameters.AddWithValue("@Email", update.Email);
                    cmd.Parameters.AddWithValue("@Phone", update.Phone);
                    cmd.Parameters.AddWithValue("@Specialization", update.Specialization);

                    conn.Open();

                    int rows = cmd.ExecuteNonQuery();

                    return rows > 0
                        ? "Teacher updated successfully."
                        : "Teacher not found.";
                }
            }
            catch (Exception ex)
            {
                return ex.Message;
            }
        }

        public string DeleteTeacher(int id)
        {
            try
            {
                using (SqlConnection conn = new SqlConnection(connection))
                {
                    conn.Open();

                    // check if assigned
                    string check =
                        "SELECT COUNT(*) FROM Classes WHERE TeacherId=@Id";

                    SqlCommand cmd = new SqlCommand(check, conn);
                    cmd.Parameters.AddWithValue("@Id", id);

                    int count = (int)cmd.ExecuteScalar();

                    if (count > 0)
                    {
                        return "assigned";
                    }

                    string query =
                        "DELETE FROM Teachers WHERE TeacherId=@Id";

                    SqlCommand deleteCmd = new SqlCommand(query, conn);
                    deleteCmd.Parameters.AddWithValue("@Id", id);

                    int rows = deleteCmd.ExecuteNonQuery();

                    if (rows > 0)
                        return "success";

                    return "notfound";
                }
            }
            catch
            {
                return "error";
            }
        }
    }
}