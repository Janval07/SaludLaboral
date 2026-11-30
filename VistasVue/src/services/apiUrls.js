///////////////
//// LOCAL ////
///////////////
//const baseURL = window.location.origin;
function obtenerBaseURL() {
    if (window.location.port === "5173") {
        return "https://localhost:44338";
    } else {
        return window.location.origin;
    }
}

const baseURL = obtenerBaseURL();

export default {
    ////  USER  ////
    login: baseURL + '/api/login',
    agregarUsuario: baseURL + '/api/AgregarUsuario',
    consultarUsuario: baseURL + '/api/ConsultarUsuario',
    consultarUsuarios: baseURL + '/api/ConsultarUsuarios',
    eliminarUsuario: baseURL + '/api/EliminarUsuario',
    guardarDatosFormulario: baseURL + '/api/GuardarDatosFormulario',
    guardarRespuestas: baseURL + '/api/GuardarRespuestas',
    obtenerPreguntas: baseURL + '/api/ObtenerPreguntas',
    obtenerOpciones: baseURL + '/api/ObtenerOpciones',
    modificarUsuario: baseURL + '/api/ModificarUsuario',
    consultarTrabajador: baseURL + '/api/ConsultarTrabajador'
};