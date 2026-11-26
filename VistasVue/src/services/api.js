import axios from 'axios'

////  ***************************** /////
////  FUNCIONES GENERALES API       /////
////  ***************************** /////

const apiRequest = async (type, url, body, headers) => {
        
    if (type.toUpperCase() == 'GET') {
        return axiosGet(url, headers)
    }
    else if (type.toUpperCase() == 'POST') {
        return axiosPost(url, body, headers)           
    }
    else if (type.toUpperCase() == 'PUT') {
        return axiosPut(url, body, headers)
    }
    else if (type.toUpperCase() == 'DELETE') {
        return axiosDelete(url, headers)
    }
    else {
        return null
    }
}



const axiosGet = (uri, headers) => {
    return axios.get(uri, headers)
    .then(response => response.data)
    .catch ((error) => {
        // Manejo del error
        if (error.response) {
          // La solicitud se hizo y el servidor respondió con un código de estado fuera del rango de 2xx
          throw new Error(`Error en la respuesta del servidor: ${error.response.status}: ${error.response.data.message || 'Error desconocido'}`);
        } else if (error.request) {
          // La solicitud se hizo pero no hubo respuesta
          throw new Error('No se recibió respuesta del servidor.');
          //renuevaToken(error.request)
        } else {
          // Algo sucedió al configurar la solicitud
          //console.error('Error al configurar la solicitud:', error.message);
          throw new Error(`Error en la solicitud: ${error.message}`);
        }
      })
}

const axiosPost = (uri, body, headers) => {
    return axios.post(uri, body, headers)
    .then(response => response.data)
    .catch ((error) => {
        // Manejo del error
        if (error.response) {
          // La solicitud se hizo y el servidor respondió con un código de estado fuera del rango de 2xx          
          throw new Error(`Error en la respuesta del servidor: ${error.response.status}: ${error.response.data.message || 'Error desconocido'}`);
        } else if (error.request) {
          // La solicitud se hizo pero no hubo respuesta
          throw new Error('No se recibió respuesta del servidor.');
        } else {
          // Algo sucedió al configurar la solicitud
          //console.error('Error al configurar la solicitud:', error.message);
          throw new Error(`Error en la solicitud: ${error.message}`);
        }
      })
}

const axiosPut = (uri, body, headers) => {
    return axios.put(uri, body, headers)
    .then(response => response.data)
    .catch ((error) => {
        // Manejo del error
        if (error.response) {
          // La solicitud se hizo y el servidor respondió con un código de estado fuera del rango de 2xx
          throw new Error(`Error en la respuesta del servidor: ${error.response.status}: ${error.response.data.message || 'Error desconocido'}`);
        } else if (error.request) {
          // La solicitud se hizo pero no hubo respuesta         
          throw new Error('No se recibió respuesta del servidor.');
        } else {
          // Algo sucedió al configurar la solicitud
          //console.error('Error al configurar la solicitud:', error.message);
          throw new Error(`Error en la solicitud: ${error.message}`);
        }
      })
}

const axiosDelete = (uri, headers) => {
    return axios.delete(uri, headers)
    .then(response => response.data)
    .catch ((error) => {
        // Manejo del error
        if (error.response) {
          // La solicitud se hizo y el servidor respondió con un código de estado fuera del rango de 2xx
          throw new Error(`Error en la respuesta del servidor: ${error.response.status}: ${error.response.data.message || 'Error desconocido'}`);
        } else if (error.request) {
          // La solicitud se hizo pero no hubo respuesta
          throw new Error('No se recibió respuesta del servidor.');
        } else {
          // Algo sucedió al configurar la solicitud
          //console.error('Error al configurar la solicitud:', error.message);
          throw new Error(`Error en la solicitud: ${error.message}`);
        }
      })
}


export default {
    apiRequest,
}




