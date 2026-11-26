using Microsoft.Extensions.Configuration;
using System;

namespace Final.Datos
{
    public static class SQLConnection
    {
        private static readonly IConfigurationRoot _configuration;

        static SQLConnection()
        {
            // AppContext.BaseDirectory apunta siempre al directorio donde reside el ejecutable/DLL,
            // funcionando igual en Debug (bin/Debug/netX.0) y en Producción.
            var builder = new ConfigurationBuilder()
                .SetBasePath(AppContext.BaseDirectory)
                .AddJsonFile("appsettings.json", optional: false, reloadOnChange: true)
                .AddEnvironmentVariables(); // Permite sobrescribir con variables de Azure/Servidor

            _configuration = builder.Build();
        }

        /// <summary>
        /// Obtiene la cadena de conexión especificada desde appsettings.json o variables de entorno.
        /// </summary>
        /// <param name="llaveCadena">Nombre de la llave dentro de "ConnectionStrings".</param>
        /// <returns>La cadena de conexión configurada.</returns>
        public static string DB_ObtenCadenaConexion(string llaveCadena)
        {
            if (string.IsNullOrWhiteSpace(llaveCadena))
            {
                throw new ArgumentException("El nombre de la cadena de conexión no puede estar vacío.", nameof(llaveCadena));
            }

            // Busca primero en la sección "ConnectionStrings" de appsettings.json 
            // o en variables de entorno tipo ConnectionStrings__NombreLlave
            string? connectionString = _configuration.GetConnectionString(llaveCadena);

            if (string.IsNullOrWhiteSpace(connectionString))
            {
                throw new InvalidOperationException(
                    $"No se encontró la cadena de conexión '{llaveCadena}' en appsettings.json ni en las variables de entorno.");
            }

            return connectionString;
        }
    }
}