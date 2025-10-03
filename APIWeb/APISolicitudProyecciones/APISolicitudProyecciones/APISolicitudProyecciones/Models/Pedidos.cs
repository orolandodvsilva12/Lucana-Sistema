namespace APISolicitudProyecciones.Models
{
    public class Pedidos
    {
        public int IdPedido { get; set; }
        public string CodigoPedido { get; set; } = string.Empty;
        public string Cliente { get; set; } = string.Empty;
        public string Producto { get; set; } = string.Empty;
        public int Cantidad { get; set; }
        public DateTime FechaPedido { get; set; }
        public int IdEstado { get; set; }
        public DateTime FechaRegistro { get; set; } = DateTime.Now;
        public DateTime FechaModificacion { get; set; } = DateTime.Now;
    }
}
