using Al_Falaax_School_Managment.data;
using Al_Falaax_School_Managment.models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Al_Falaax_School_Managment.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EnrollmenController : ControllerBase
    {
        EnrollmentData db =
          new EnrollmentData();

        // GET: api/Enrollment
        [HttpGet]
        public IActionResult GetEnrollments()
        {
            return Ok(db.GetEnrollments());
        }

        // POST: api/Enrollment
        [HttpPost]
        public IActionResult InsertEnrollment(
            [FromBody] EnrollmntModel add)
        {
            var result =
                db.InsertEnrollment(add);

            if (result ==
                "Enrollment Added Successfully.")
            {
                return Ok(result);
            }

            return BadRequest(result);
        }

        // PUT: api/Enrollment
        [HttpPut]
        public IActionResult UpdateEnrollment(
            [FromBody] EnrollmntModel update)
        {
            var result =
                db.UpdateEnrollment(update);

            if (result ==
                "Enrollment updated successfully.")
            {
                return Ok(result);
            }

            return NotFound(result);
        }

        // DELETE: api/Enrollment/1
        [HttpDelete("{id}")]
        public IActionResult DeleteEnrollment(int id)
        {
            var result =
                db.DeleteEnrollment(id);

            if (result ==
                "Enrollment deleted successfully.")
            {
                return Ok(result);
            }

            return NotFound(result);
        }
    
}
}
