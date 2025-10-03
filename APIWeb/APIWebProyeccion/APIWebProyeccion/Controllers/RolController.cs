using Microsoft.AspNetCore.Mvc;
using APIWebProyeccion.Data;
using APIWebProyeccion.Modelos;
using Microsoft.EntityFrameworkCore;

namespace APIWebProyeccion.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class RolController : ControllerBase
    {
         private readonly ApplicationDbContext _context;

        public RolController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet("opciones-permisos/{idRol}")]
        public async Task<IActionResult> ObtenerOpcionesYPermisosPorRol(int idRol)
        {
            var opcionesPermisos = await _context.RolOpcionPermisos
                .Where(rp => rp.IdRol == idRol && rp.IdEstado == 1)
                .Select(rp => new 
                {
                    rp.IdOpcion,
                    rp.IdPermiso
                })
                .ToListAsync();

            if (!opcionesPermisos.Any())
            {
                return NotFound("No se encontraron opciones activas para este rol");
            }

            return Ok(opcionesPermisos);
        }
    }
}
