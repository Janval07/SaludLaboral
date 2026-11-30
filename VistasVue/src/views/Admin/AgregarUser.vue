<template>
  <div class="min-vh-100 d-flex align-items-center justify-content-center px-3 py-4">
    <div class="card shadow-lg border-0 rounded-4 w-100" style="max-width: 700px">
      <div class="px-4 pt-4">
        <router-link to="/AdminUser" class="btn btn-sm btn-light text-secondary rounded-pill">
          <i class="bi bi-arrow-left me-1" aria-hidden="true"></i>
          Regresar
        </router-link>
      </div>

      <div class="card-header bg-white border-bottom-0 pt-4 pb-0 text-center">
        <h3 class="fw-bold text-primary">Registro de Nuevo Estudiante</h3>
        <p class="text-muted">Ingrese los datos del alumno para darlo de alta en el sistema.</p>
      </div>

      <div class="card-body p-4">
        <form ref="form" @submit.prevent="AgregarUser">
          <div class="row g-3">
            <div class="col-md-6">
              <label for="id" class="form-label fw-semibold">ID del alumno:</label>
              <div class="input-group">
                <span class="input-group-text bg-light" aria-hidden="true">
                  <i class="bi bi-hash"></i>
                </span>
                <input
                  id="id"
                  v-model="id_estudiante"
                  name="id"
                  type="number"
                  class="form-control"
                  placeholder="Ej. 12345"
                  required
                />
              </div>
            </div>

            <div class="col-md-6">
              <label for="nombre" class="form-label fw-semibold">Nombre:</label>
              <div class="input-group">
                <span class="input-group-text bg-light" aria-hidden="true">
                  <i class="bi bi-person"></i>
                </span>
                <input
                  id="nombre"
                  v-model="nombre"
                  name="nombre"
                  type="text"
                  class="form-control"
                  placeholder="Nombre del estudiante"
                  required
                />
              </div>
            </div>

            <div class="col-md-6">
              <label for="apellidos" class="form-label fw-semibold">Apellidos:</label>
              <div class="input-group">
                <span class="input-group-text bg-light" aria-hidden="true">
                  <i class="bi bi-person-lines-fill"></i>
                </span>
                <input
                  id="apellidos"
                  v-model="apellidos"
                  name="apellidos"
                  type="text"
                  class="form-control"
                  placeholder="Apellidos del estudiante"
                  required
                />
              </div>
            </div>

            <div class="col-md-6">
              <label for="grupo" class="form-label fw-semibold">Grupo:</label>
              <div class="input-group">
                <span class="input-group-text bg-light" aria-hidden="true">
                  <i class="bi bi-people"></i>
                </span>
                <input
                  id="grupo"
                  v-model="grupo"
                  name="grupo"
                  type="text"
                  class="form-control"
                  placeholder="Ej. 3A"
                  required
                />
              </div>
            </div>

            <div class="col-md-6">
              <label for="password" class="form-label fw-semibold">Contraseña:</label>
              <div class="input-group">
                <span class="input-group-text bg-light" aria-hidden="true">
                  <i class="bi bi-key"></i>
                </span>
                <input
                  id="password"
                  v-model="contrasena"
                  name="password"
                  type="password"
                  class="form-control"
                  placeholder="Ingrese una contraseña"
                  autocomplete="new-password"
                  required
                />
              </div>
            </div>

            <div class="col-md-6">
              <label for="rol" class="form-label fw-semibold">Rol:</label>
              <select id="rol" v-model="rol" name="rol" class="form-select" required>
                <option value="">Seleccione una opción</option>
                <option value="user">Alumno</option>
                <option value="admin">Administrador</option>
              </select>
            </div>
          </div>

          <div class="d-flex justify-content-end gap-3 mt-4">
            <button
              type="button"
              class="btn btn-outline-secondary rounded-pill px-4"
              @click="LimpiarCampos"
            >
              <i class="bi bi-eraser me-2" aria-hidden="true"></i>
              Limpiar
            </button>
            <button
              type="button"
              class="btn btn-primary rounded-pill px-4 shadow-sm"
              @click="AgregarUser"
            >
              <i class="bi bi-save me-2" aria-hidden="true"></i>
              Guardar Estudiante
            </button>
          </div>
        </form>
      </div>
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
      nombre: null,
      apellidos: null,
      grupo: null,
      contrasena: null,
      rol: null,
    }
  },
  methods: {
    async AgregarUser() {
      if (!this.$refs.form.reportValidity()) return

      var Usuario = {
        Id_estudiante: this.id_estudiante,
        Nombre: this.nombre,
        Apellidos: this.apellidos,
        Grupo: this.grupo,
        Contrasena: this.contrasena,
        Rol: this.rol,
      }

      await api.apiRequest('post', url.agregarUsuario, Usuario)
      this.LimpiarCampos()
      alert('¡Usuario registrado con éxito!')
    },

    async LimpiarCampos() {
      this.id_estudiante = null
      this.nombre = null
      this.apellidos = null
      this.grupo = null
      this.contrasena = null
      this.rol = null
    },
  },
}
</script>
