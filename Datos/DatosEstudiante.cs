using Final.Entidades;
using Final.Models;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;

namespace Final.Datos
{
    public class DatosEstudiante : DatosBase
    {
        public EntEstudiante Test(int id)
        {
            var data = context.Estudiante
                .AsNoTracking()
                .Where(w => w.id_estudiante == id)
                .FirstOrDefault();

            //Convierte los resultados de base de datos a un objeto igual a la tabla
            EntEstudiante datosEstudiantes = mapperEntity.ToEntity<EntEstudiante>(data);

            return datosEstudiantes;
        }


        public EntEstudiante ValidaUsuario(EntEstudiante Estudiante)
        {
            var data = context.Estudiante
                .AsNoTracking()
                .Where(w => w.id_estudiante == Estudiante.Id_estudiante && w.Contrasena == Estudiante.Contrasena)
                .FirstOrDefault();

            //Convierte los resultados de base de datos a un objeto igual a la tabla
            EntEstudiante datosEstudiantes = mapperEntity.ToEntity<EntEstudiante>(data);

            return datosEstudiantes;
        }

        public void GuardarUsuario(EntEstudiante Usuario)
        {
            //Convierte EntEstudiante(Programa) a estudiante (de la base de datos)
            Estudiante entity = mapperEntity.ToEntity<Estudiante>(Usuario);

            //Agrega el nuevo estudiante y lo salva
            context.Estudiante.Add(entity);
            context.SaveChanges();

            return;

        }

        public void EliminarUsuario(EntEstudiante Usuario)
        {

            //valida que el usuario no exista en trabajador_estudiante, y si existe primero lo borra
            var dataTrabajadorEstudiante = context.Trabajador_Estudiante
                .Where(e => e.id_estudiante == Usuario.Id_estudiante)
                .FirstOrDefault();
            if (dataTrabajadorEstudiante != null)
            {
                context.Trabajador_Estudiante.Remove(dataTrabajadorEstudiante);
            }

            var data = context.Estudiante
            .Where(e => e.id_estudiante == Usuario.Id_estudiante)
            .FirstOrDefault();

            context.Estudiante.Remove(data);
            context.SaveChanges();

            return;
        }

        public void ModificarUsuario(EntEstudiante Usuario)
        {
            var data = context.Estudiante
                .Where(e => e.id_estudiante == Usuario.Id_estudiante)
                .FirstOrDefault();

            if (data != null)
            {
                data.Nombre = Usuario.Nombre;
                data.Apellidos = Usuario.Apellidos;
                data.Contrasena = Usuario.Contrasena;
                data.Grupo = Usuario.Grupo;
                data.Rol = Usuario.Rol;

                context.SaveChanges();
            }


            return;
        }

        public EntEstudiante ConsultarUsuario(EntEstudiante Estudiante)
        {
            var data = context.Estudiante
                .AsNoTracking()
                .Where(w => w.id_estudiante == Estudiante.Id_estudiante)
                .FirstOrDefault();

            //Convierte los resultados de base de datos a un objeto igual a la tabla
            EntEstudiante datosEstudiantes = mapperEntity.ToEntity<EntEstudiante>(data);

            return datosEstudiantes;
        }

        // busca todos los usuarios
        public List<EntEstudiante> ConsultarUsuarios()
        {
            var data = context.Estudiante
                .AsNoTracking()
                .ToList();
            //Convierte los resultados de base de datos a un objeto igual a la tabla
            List<EntEstudiante> datosEstudiantes = mapperEntity.ToEntity<List<EntEstudiante>>(data);
            return datosEstudiantes;
        }

    }
}
