using System.ComponentModel.DataAnnotations;

namespace APIWebProyeccion.Modelos
{
    public class Usuario
    {
        [Key]
        public int IdUsuario { get; set; }
        public string NombreUsuario { get; set; }
        public string ContraseñaHash { get; set; }
        public string NombreCompleto { get; set; }
        public string Correo { get; set; }

        public int IdEstado { get; set; }
        public Estado Estado { get; set; }

        public DateTime FechaRegistro { get; set; }
        public DateTime? FechaModificacion { get; set; }

        public ICollection<UsuarioRol> UsuarioRoles { get; set; }
    }
}
