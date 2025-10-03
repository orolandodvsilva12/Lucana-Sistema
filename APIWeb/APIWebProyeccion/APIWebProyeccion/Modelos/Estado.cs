using System.ComponentModel.DataAnnotations;

namespace APIWebProyeccion.Modelos
{
    public class Estado
    {
        [Key]
        public int IdEstado { get; set; }
        public string NombreEstado { get; set; }
        public string Descripcion { get; set; }
    }
}
