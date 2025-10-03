using APISolicitudProyecciones.Models;
using Microsoft.EntityFrameworkCore;
using System;

namespace APISolicitudProyecciones.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Estados> Estados { get; set; }
        public DbSet<Pedidos> Pedidos { get; set; }
        public DbSet<SolicitudProyeccion> Solicitudes { get; set; }
        public DbSet<ReporteProyeccion> Reportes { get; set; }
        public DbSet<Log> Logs { get; set; }
    }
}
