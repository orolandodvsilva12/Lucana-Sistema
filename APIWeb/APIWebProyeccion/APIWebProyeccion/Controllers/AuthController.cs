using Microsoft.AspNetCore.Mvc;
using APIWebProyeccion.Data;
using APIWebProyeccion.Modelos;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using BCrypt.Net;
using System.Text.Json.Serialization;


namespace APIWebProyeccion.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public AuthController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginSolicitud request)
            {
            var usuario = await _context.Usuarios
                .Include(u => u.UsuarioRoles)
                .ThenInclude(ur => ur.Rol)
                .FirstOrDefaultAsync(u => u.NombreUsuario == request.NombreUsuario
                                       && u.ContraseñaHash == request.Contraseña);

            //if (usuario == null || !BCrypt.Net.BCrypt.Verify(request.Contraseña, usuario.ContraseñaHash))
            if (usuario == null)
            {
                return Unauthorized("Usuario o contraseña incorrectos");
            }

            var rolSeleccionado = usuario.UsuarioRoles
                .FirstOrDefault(ur => ur.Rol.NombreRol == request.Rol);

            if (rolSeleccionado == null)
            {
                return Unauthorized("El usuario no tiene asignado ese rol");
            }

            return Ok(new
            {
                usuario.IdUsuario,
                usuario.NombreUsuario,
                usuario.NombreCompleto,
                usuario.Correo,
                Rol = rolSeleccionado.Rol.NombreRol,
                Id_rol = rolSeleccionado.IdRol
            });
        }
    }
}
