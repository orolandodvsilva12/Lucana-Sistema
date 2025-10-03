using Microsoft.EntityFrameworkCore;
using APIWebProyeccion.Modelos;

namespace APIWebProyeccion.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options) { }

        public DbSet<Estado> Estados { get; set; }
        public DbSet<Usuario> Usuarios { get; set; }
        public DbSet<Rol> Roles { get; set; }
        public DbSet<Opcion> Opciones { get; set; }
        public DbSet<Permiso> Permisos { get; set; }

        public DbSet<UsuarioRol> UsuarioRoles { get; set; }
        public DbSet<RolOpcionPermiso> RolOpcionPermisos { get; set; }
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Tablas
            modelBuilder.Entity<Estado>().ToTable("estados");
            modelBuilder.Entity<Usuario>().ToTable("usuarios");
            modelBuilder.Entity<Rol>().ToTable("roles");
            modelBuilder.Entity<Opcion>().ToTable("opciones");
            modelBuilder.Entity<Permiso>().ToTable("permisos");
            modelBuilder.Entity<UsuarioRol>().ToTable("usuario_rol");
            modelBuilder.Entity<RolOpcionPermiso>().ToTable("rol_opcion_permiso");

            // Estados
            modelBuilder.Entity<Estado>(entity =>
            {
                entity.HasKey(e => e.IdEstado);
                entity.Property(e => e.IdEstado).HasColumnName("idestado");
                entity.Property(e => e.NombreEstado).HasColumnName("nombreestado");
                entity.Property(e => e.Descripcion).HasColumnName("descripcion");
            });

            // Usuarios
            modelBuilder.Entity<Usuario>(entity =>
            {
                entity.HasKey(u => u.IdUsuario);
                entity.Property(u => u.IdUsuario).HasColumnName("idusuario");
                entity.Property(u => u.NombreUsuario).HasColumnName("nombreusuario");
                entity.Property(u => u.ContraseñaHash).HasColumnName("contraseñahash");
                entity.Property(u => u.NombreCompleto).HasColumnName("nombrecompleto");
                entity.Property(u => u.Correo).HasColumnName("correo");
                entity.Property(u => u.IdEstado).HasColumnName("idestado");
                entity.Property(u => u.FechaRegistro).HasColumnName("fecharegistro");
                entity.Property(u => u.FechaModificacion).HasColumnName("fechamodificacion");

                entity.HasOne(u => u.Estado).WithMany().HasForeignKey(u => u.IdEstado);
                entity.HasMany(u => u.UsuarioRoles).WithOne(ur => ur.Usuario).HasForeignKey(ur => ur.IdUsuario);
            });

            // Roles
            modelBuilder.Entity<Rol>(entity =>
            {
                entity.HasKey(r => r.IdRol);
                entity.Property(r => r.IdRol).HasColumnName("idrol");
                entity.Property(r => r.NombreRol).HasColumnName("nombrerol");
                entity.Property(r => r.Descripcion).HasColumnName("descripcion");
                entity.Property(r => r.IdEstado).HasColumnName("idestado");
                entity.Property(r => r.FechaRegistro).HasColumnName("fecharegistro");
                entity.Property(r => r.FechaModificacion).HasColumnName("fechamodificacion");

                entity.HasOne(r => r.Estado).WithMany().HasForeignKey(r => r.IdEstado);
                entity.HasMany(r => r.UsuarioRoles).WithOne(ur => ur.Rol).HasForeignKey(ur => ur.IdRol);
                entity.HasMany(r => r.RolOpcionesPermisos).WithOne(rp => rp.Rol).HasForeignKey(rp => rp.IdRol);
            });

            // Opciones
            modelBuilder.Entity<Opcion>(entity =>
            {
                entity.HasKey(o => o.IdOpcion);
                entity.Property(o => o.IdOpcion).HasColumnName("idopcion");
                entity.Property(o => o.NombreOpcion).HasColumnName("nombreopcion");
                entity.Property(o => o.Descripcion).HasColumnName("descripcion");
                entity.Property(o => o.IdEstado).HasColumnName("idestado");
                entity.Property(o => o.FechaRegistro).HasColumnName("fecharegistro");
                entity.Property(o => o.FechaModificacion).HasColumnName("fechamodificacion");

                entity.HasOne(o => o.Estado).WithMany().HasForeignKey(o => o.IdEstado);
                entity.HasMany(o => o.RolOpcionesPermisos).WithOne(rp => rp.Opcion).HasForeignKey(rp => rp.IdOpcion);
            });

            // Permisos
            modelBuilder.Entity<Permiso>(entity =>
            {
                entity.HasKey(p => p.IdPermiso);
                entity.Property(p => p.IdPermiso).HasColumnName("idpermiso");
                entity.Property(p => p.NombrePermiso).HasColumnName("nombrepermiso");
                entity.Property(p => p.Descripcion).HasColumnName("descripcion");
                entity.Property(p => p.IdEstado).HasColumnName("idestado");
                entity.Property(p => p.FechaRegistro).HasColumnName("fecharegistro");
                entity.Property(p => p.FechaModificacion).HasColumnName("fechamodificacion");

                entity.HasOne(p => p.Estado).WithMany().HasForeignKey(p => p.IdEstado);
                entity.HasMany(p => p.RolOpcionesPermisos).WithOne(rp => rp.Permiso).HasForeignKey(rp => rp.IdPermiso);
            });

            // UsuarioRol
            modelBuilder.Entity<UsuarioRol>(entity =>
            {
                entity.HasKey(ur => new { ur.IdUsuario, ur.IdRol });

                entity.Property(ur => ur.IdUsuario).HasColumnName("idusuario");
                entity.Property(ur => ur.IdRol).HasColumnName("idrol");
                entity.Property(ur => ur.IdEstado).HasColumnName("idestado");
                entity.Property(ur => ur.FechaRegistro).HasColumnName("fecharegistro");
                entity.Property(ur => ur.FechaModificacion).HasColumnName("fechamodificacion");

                entity.HasOne(ur => ur.Estado).WithMany().HasForeignKey(ur => ur.IdEstado);
            });

            // RolOpcionPermiso
            modelBuilder.Entity<RolOpcionPermiso>(entity =>
            {
                entity.HasKey(rp => new { rp.IdRol, rp.IdOpcion, rp.IdPermiso });

                entity.Property(rp => rp.IdRol).HasColumnName("idrol");
                entity.Property(rp => rp.IdOpcion).HasColumnName("idopcion");
                entity.Property(rp => rp.IdPermiso).HasColumnName("idpermiso");
                entity.Property(rp => rp.IdEstado).HasColumnName("idestado");
                entity.Property(rp => rp.FechaRegistro).HasColumnName("fecharegistro");
                entity.Property(rp => rp.FechaModificacion).HasColumnName("fechamodificacion");

                entity.HasOne(rp => rp.Estado).WithMany().HasForeignKey(rp => rp.IdEstado);
            });
        }
    }
}
