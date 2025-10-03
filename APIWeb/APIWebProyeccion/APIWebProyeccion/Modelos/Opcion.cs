using System.ComponentModel.DataAnnotations;

namespace APIWebProyeccion.Modelos
{
    public class Opcion
    {
        [Key]
        public int IdOpcion { get; set; }
        public string NombreOpcion { get; set; }
        public string Descripcion { get; set; }

        public int IdEstado { get; set; }
        public Estado Estado { get; set; }

        public DateTime FechaRegistro { get; set; }
        public DateTime? FechaModificacion { get; set; }

        public ICollection<RolOpcionPermiso> RolOpcionesPermisos { get; set; }
    }
}
