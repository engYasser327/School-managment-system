using Al_Falaax_School_Managment.data;
using Al_Falaax_School_Managment.models;
using Microsoft.AspNetCore.Mvc;

[Route("api/[controller]")]
[ApiController]
public class StudentController : ControllerBase
{
    StudentData db = new StudentData();

    [HttpGet]
    public IActionResult GetStudents()
    {
        return Ok(db.GetStudents());
    }

    [HttpPost]
    public IActionResult InsertStudent([FromBody] CreateStudentModel add)
    {
        var result = db.InsertStudent(add);

        if (result == "Student Added Successfully.")
            return Ok(result);

        return BadRequest(result);
    }

    [HttpPut]
    public IActionResult UpdateStudent([FromBody] CreateStudentModel update)
    {
        var result = db.UpdateStudent(update);

        if (result == "Student updated successfully.")
            return Ok(result);

        return NotFound(result);
    }

    [HttpDelete("{StudentId}")]
    public IActionResult DeleteStudent(int StudentId)
    {
        var result = db.DeleteStudent(StudentId);

        if (result == "Student deleted successfully.")
            return Ok(result);

        return NotFound(result);
    }
}