namespace APISolicitudProyecciones.Models
{
    public class Estados
    {
        public int IdEstado { get; set; }
        public string NombreEstado { get; set; } = string.Empty;
        public string? Descripcion { get; set; }
        //public ICollection<Pedido>? Pedidos { get; set; }

        //public ICollection<SolicitudProyeccion>? Solicitudes { get; set; }
        //public ICollection<ReporteProyeccion>? Reportes { get; set; }
        //public ICollection<Log>? Logs { get; set; }
    }
}
