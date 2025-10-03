using System.ComponentModel.DataAnnotations;

namespace APIWebProyeccion.Modelos
{
    public class Rol
    {
        [Key]
        public int IdRol { get; set; }
        public string NombreRol { get; set; }
        public string Descripcion { get; set; }

        public int IdEstado { get; set; }
        public Estado Estado { get; set; }

        public DateTime FechaRegistro { get; set; }
        public DateTime? FechaModificacion { get; set; }

        public ICollection<UsuarioRol> UsuarioRoles { get; set; } = new List<UsuarioRol>();
        public ICollection<RolOpcionPermiso> RolOpcionesPermisos { get; set; } = new List<RolOpcionPermiso>();
    }
}
