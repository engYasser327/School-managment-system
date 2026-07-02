using Al_Falaax_School_Managment.data;
using Al_Falaax_School_Managment.models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Al_Falaax_School_Managment.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsersController : ControllerBase
    {
        UserData userData = new UserData();

        [HttpPost("login")]
        public IActionResult Login(LoginRequest loginRequest)
        {
            var user = userData.Login(
                loginRequest.Username,
                loginRequest.Email,
                loginRequest.Password
            );

            if (user == null)
                return Unauthorized("Invalid username/email or password");

            return Ok(new
            {
                message = "Login successful",
                user = new
                {
                    user.UserId,
                    user.Username,
                    user.Email
                }
            });
        }
    }
}
