namespace APISolicitudProyecciones.Models
{
    public class SolicitudProyeccion
    {
        public int IdSolicitud { get; set; }
        public int IdUsuario { get; set; }
        public string? PeriodoProyeccion { get; set; }
        public string? DetalleSolicitud { get; set; }
        public string? Observacion { get; set; }

    }
}
