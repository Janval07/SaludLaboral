<template>
  <div class="bloque-titulo">
    <h1>Dar de Baja al Estudiante</h1>
  </div>
  <div class="centro">
    <br /><br />
    <form>
      <label for="id">ID del alumno:</label>
      <input v-model="id_estudiante" type="number" id="id" name="id" required /><br /><br />

      <input @click="ConfirmarBaja" class="boton" value="Eliminar" />
      <input @click="LimpiarCampos" value="Limpiar" class="boton" />
    </form>

    <br />
    <p><router-link to="/AdminUser" class="regresar"> Regresar </router-link></p>
  </div>
</template>

<script>
import api from '@/services/api'
import url from '@/services/apiUrls'

export default {
  name: 'App',
  data() {
    return {
      id_estudiante: null,
    }
  },
  methods: {
    async ConfirmarBaja() {
      var id = {
        Id_estudiante: this.id_estudiante,
      }

      await api.apiRequest('post', url.eliminarUsuario, id)
      
      this.LimpiarCampos()
      alert('¡Usuario eliminado con éxito!')
    },

    async LimpiarCampos() {
      this.id_estudiante = null
    },
  },
}
</script>
