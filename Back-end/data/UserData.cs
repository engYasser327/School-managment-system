using Al_Falaax_School_Managment.models;
using Microsoft.Data.SqlClient;
using System.Collections.Generic;

namespace Al_Falaax_School_Managment.data
{
    public class UserData 
    {
        string connection = "Data Source=DESKTOP-NKP7LT2;Initial Catalog=AlFalaaxSchoolDB;Integrated Security=True;TrustServerCertificate=True";

        public Users Login(string username, string email, string password)
        {
            SqlConnection conn = new SqlConnection(connection);

            string query = @"
        SELECT TOP 1 *
        FROM Users
        WHERE (Username = @Username OR Email = @Email)
        AND Password = @Password";

            SqlCommand cmd = new SqlCommand(query, conn);
            cmd.Parameters.AddWithValue("@Username", username ?? "");
            cmd.Parameters.AddWithValue("@Email", email ?? "");
            cmd.Parameters.AddWithValue("@Password", password);

            conn.Open();

            SqlDataReader reader = cmd.ExecuteReader();

            if (reader.Read())
            {
                return new Users
                {
                    UserId = (int)reader["UserId"],
                    Username = reader["Username"].ToString(),
                    Email = reader["Email"].ToString()
                };
            }

            conn.Close();
            return null;
        }
    }
}
