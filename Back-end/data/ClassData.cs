using Al_Falaax_School_Managment.models;
using Microsoft.Data.SqlClient;
using System.Data;

namespace Al_Falaax_School_Managment.data
{
    public class ClassData
    {
        string connection =
@"Data Source=DESKTOP-NKP7LT2;
Initial Catalog=AlFalaaxSchoolDB;
Integrated Security=True;
TrustServerCertificate=True";

        // =======================
        // GET ALL CLASSES
        // =======================
        public List<ClassModel> GetClasses()
        {
            List<ClassModel> classes = new List<ClassModel>();

            using (SqlConnection conn = new SqlConnection(connection))
            {
                string query = @"
                SELECT
                    c.ClassId,
                    c.ClassName,
                    c.TeacherId,
                    c.Room,
                    t.FullName AS TeacherName,
                    COUNT(s.StudentId) AS StudentCount
                FROM Classes c
                LEFT JOIN Teachers t
                    ON c.TeacherId = t.TeacherId
                LEFT JOIN Students s
                    ON c.ClassId = s.ClassId
                GROUP BY
                    c.ClassId,
                    c.ClassName,
                    c.TeacherId,
                    c.Room,
                    t.FullName";

                SqlDataAdapter da = new SqlDataAdapter(query, conn);

                DataTable dt = new DataTable();
                da.Fill(dt);

                foreach (DataRow item in dt.Rows)
                {
                    classes.Add(new ClassModel
                    {
                        ClassId = Convert.ToInt32(item["ClassId"]),
                        ClassName = item["ClassName"].ToString(),
                        TeacherId = Convert.ToInt32(item["TeacherId"]),
                        TeacherName = item["TeacherName"].ToString(),
                        Room = item["Room"].ToString(),
                        StudentCount = Convert.ToInt32(item["StudentCount"])
                    });
                }
            }

            return classes;
        }

        // =======================
        // INSERT CLASS
        // =======================
        public string InsertClass(CreateClass add)
        {
            using (SqlConnection conn = new SqlConnection(connection))
            {
                conn.Open();

                string checkTeacher =
                    "SELECT COUNT(*) FROM Teachers WHERE TeacherId=@TeacherId";

                SqlCommand cmd = new SqlCommand(checkTeacher, conn);
                cmd.Parameters.AddWithValue("@TeacherId", add.TeacherId);

                int count = (int)cmd.ExecuteScalar();

                if (count == 0)
                    return "Teacher does not exist.";

                string query = @"
                INSERT INTO Classes(ClassName,TeacherId,Room)
                VALUES(@ClassName,@TeacherId,@Room)";

                cmd = new SqlCommand(query, conn);

                cmd.Parameters.AddWithValue("@ClassName", add.ClassName);
                cmd.Parameters.AddWithValue("@TeacherId", add.TeacherId);
                cmd.Parameters.AddWithValue("@Room", add.Room);

                cmd.ExecuteNonQuery();

                return "Class Added Successfully.";
            }
        }

        // =======================
        // UPDATE CLASS
        // =======================
        public string UpdateClass(CreateClass update)
        {
            using (SqlConnection conn = new SqlConnection(connection))
            {
                string query = @"
                UPDATE Classes
                SET
                    ClassName=@ClassName,
                    TeacherId=@TeacherId,
                    Room=@Room
                WHERE ClassId=@Id";

                SqlCommand cmd = new SqlCommand(query, conn);

                cmd.Parameters.AddWithValue("@Id", update.ClassId);
                cmd.Parameters.AddWithValue("@ClassName", update.ClassName);
                cmd.Parameters.AddWithValue("@TeacherId", update.TeacherId);
                cmd.Parameters.AddWithValue("@Room", update.Room);

                conn.Open();

                int rows = cmd.ExecuteNonQuery();

                if (rows > 0)
                    return "Class updated successfully.";

                return "Class not found.";
            }
        }

        // =======================
        // DELETE CLASS
        // =======================
        public string DeleteClass(int id)
        {
            using (SqlConnection conn = new SqlConnection(connection))
            {
                string check =
                    "SELECT COUNT(*) FROM Students WHERE ClassId=@Id";

                SqlCommand cmd = new SqlCommand(check, conn);

                cmd.Parameters.AddWithValue("@Id", id);

                conn.Open();

                int count = (int)cmd.ExecuteScalar();

                if (count > 0)
                    return "Cannot delete. Students are assigned to this class.";

                string query =
                    "DELETE FROM Classes WHERE ClassId=@Id";

                cmd = new SqlCommand(query, conn);

                cmd.Parameters.AddWithValue("@Id", id);

                int rows = cmd.ExecuteNonQuery();

                if (rows > 0)
                    return "Class deleted successfully.";

                return "Class not found.";
            }
        }
    }
}