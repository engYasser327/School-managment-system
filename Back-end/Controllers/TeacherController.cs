using Al_Falaax_School_Managment.data;
using Al_Falaax_School_Managment.models;
using Microsoft.AspNetCore.Mvc;

namespace Al_Falaax_School_Managment.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TeacherController : ControllerBase
    {
        TeacherData data = new TeacherData();

        // GET
        [HttpGet]
        public IActionResult GetTeachers()
        {
            return Ok(data.GetTeachers());
        }

        // POST
        [HttpPost]
        public IActionResult InsertTeacher(TeacherModel teacher)
        {
            var result = data.InsertTeacher(teacher);

            if (result.Contains("Successfully"))
                return Ok(result);

            return BadRequest(result);
        }

        // PUT
        [HttpPut]
        public IActionResult UpdateTeacher(TeacherModel teacher)
        {
            var result = data.UpdateTeacher(teacher);

            if (result == "Teacher not found.")
                return NotFound(result);

            return Ok(result);
        }

        // DELETE
        [HttpDelete("{id}")]
        public IActionResult DeleteTeacher(int id)
        {
            var result = data.DeleteTeacher(id);

            if (result == "success")
                return Ok("Teacher deleted successfully.");

            if (result == "assigned")
                return BadRequest("Teacher is assigned to a class.");

            if (result == "notfound")
                return NotFound("Teacher not found.");

            return StatusCode(500, "Server error");
        }
    }
}