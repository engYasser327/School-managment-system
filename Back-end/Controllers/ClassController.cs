using Al_Falaax_School_Managment.data;
using Al_Falaax_School_Managment.models;
using Microsoft.AspNetCore.Mvc;

namespace Al_Falaax_School_Managment.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ClassController : ControllerBase
    {
        ClassData db = new ClassData();

        // GET: api/Class
        [HttpGet]
        public IActionResult GetClasses()
        {
            return Ok(db.GetClasses());
        }

        // POST: api/Class
        [HttpPost]
        public IActionResult InsertClass([FromBody] CreateClass add)
        {
            var result = db.InsertClass(add);

            if (result == "Class Added Successfully.")
                return Ok(result);

            return BadRequest(result);
        }

        // PUT: api/Class
        [HttpPut]
        public IActionResult UpdateClass([FromBody] CreateClass update)
        {
            var result = db.UpdateClass(update);

            if (result == "Class updated successfully.")
                return Ok(result);

            return NotFound(result);
        }

        // DELETE: api/Class/{id}
        [HttpDelete("{id}")]
        public IActionResult DeleteClass(int id)
        {
            var result = db.DeleteClass(id);

            if (result == "Class deleted successfully.")
                return Ok(result);

            if (result == "Cannot delete. Students are assigned to this class.")
                return BadRequest(result);

            return NotFound(result);
        }
    }
}