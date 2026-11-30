<template>
  <div
    class="card shadow-lg border-0 rounded-4 mx-auto mt-5 border-top border-danger border-4"
    style="max-width: 500px"
  >
    <div class="px-4 pt-4">
      <router-link to="/AdminUser" class="btn btn-sm btn-light text-secondary rounded-pill">
        <i class="bi bi-arrow-left me-1"></i>
        Regresar
      </router-link>
    </div>

    <div class="card-header bg-white border-bottom-0 pt-4 pb-0 text-center">
      <h4 class="fw-bold text-danger">
        <i class="bi bi-exclamation-triangle-fill me-2"></i>Dar de Baja al Estudiante
      </h4>
      <p class="text-muted small mt-2">
        Esta acción eliminará permanentemente al estudiante del sistema. Por favor, asegúrese de
        ingresar el ID correcto.
      </p>
    </div>

    <div class="card-body p-4">
      <form @submit.prevent>
        <label for="id" class="form-label fw-semibold">ID del Alumno a Eliminar:</label>
        <div class="input-group mb-4">
          <span class="input-group-text bg-light text-danger">
            <i class="bi bi-person-x"></i>
          </span>
          <input
            id="id"
            v-model="id_estudiante"
            type="number"
            class="form-control"
            placeholder="Ej. 12345"
            required
          />
        </div>

        <div class="d-flex justify-content-end gap-3 mt-4">
          <button
            type="button"
            class="btn btn-outline-secondary rounded-pill px-4"
            @click="LimpiarCampos"
          >
            <i class="bi bi-eraser me-2"></i>
            Limpiar
          </button>
          <button
            type="button"
            class="btn btn-danger rounded-pill px-4 shadow-sm"
            @click="ConfirmarBaja"
          >
            <i class="bi bi-trash me-2"></i>
            Eliminar Estudiante
          </button>
        </div>
      </form>
    </div>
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
      if (this.id_estudiante === null || this.id_estudiante === '') {
        alert('Ingrese el ID del estudiante.')
        return
      }

      if (
        !confirm(
          '¿Estás seguro de que deseas eliminar a este estudiante? Esta acción no se puede deshacer.',
        )
      )
        return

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
