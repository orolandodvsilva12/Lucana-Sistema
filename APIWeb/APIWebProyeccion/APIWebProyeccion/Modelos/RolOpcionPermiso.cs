namespace APIWebProyeccion.Modelos
{
    public class RolOpcionPermiso
    {
        public int IdRol { get; set; }
        public Rol Rol { get; set; }

        public int IdOpcion { get; set; }
        public Opcion Opcion { get; set; }

        public int IdPermiso { get; set; }
        public Permiso Permiso { get; set; }

        public int IdEstado { get; set; }
        public Estado Estado { get; set; }

        public DateTime FechaRegistro { get; set; }
        public DateTime? FechaModificacion { get; set; }
    }
}
