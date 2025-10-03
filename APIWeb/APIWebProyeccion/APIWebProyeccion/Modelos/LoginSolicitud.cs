using System.Text.Json.Serialization;

namespace APIWebProyeccion.Modelos
{
    public class LoginSolicitud
    {
        [JsonPropertyName("nombreUsuario")]
        public string NombreUsuario { get; set; }

        [JsonPropertyName("contraseña")]
        public string Contraseña { get; set; }

        [JsonPropertyName("rol")]
        public string Rol { get; set; }
    }
}
