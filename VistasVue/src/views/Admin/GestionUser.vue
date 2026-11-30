<template>
  <nav class="navbar sticky-top navbar-expand-sm bg-white shadow-sm gestion-navbar">
    <div class="container-fluid">
      <a class="navbar-brand ms-2" href="#">
        <span class="web-color">
          <i class="bi bi-people me-2" aria-hidden="true"></i>
          GESTIÓN DE USUARIOS
        </span>
      </a>
    </div>
  </nav>

  <main class="gestion-page">
    <div class="gestion-container">
      <router-link to="/InicioAdmin" class="btn btn-outline-secondary rounded-pill mb-4">
        <i class="bi bi-arrow-left me-2" aria-hidden="true"></i>
        Regresar
      </router-link>

      <section class="card shadow-sm border-0 rounded-4">
        <div class="card-body p-3 p-md-4">
          <header class="mb-4">
            <div class="mb-4">
              <h1 class="page-title mb-1">Estudiantes</h1>
              <p class="page-subtitle mb-0">Consulta y administra los usuarios registrados.</p>
            </div>

            <div class="gestion-toolbar">
              <button type="button" class="btn-add-user" @click="abrirAlta">
                <span class="add-user-icon" aria-hidden="true">
                  <i class="bi bi-person-plus-fill"></i>
                </span>
                <span>Agregar usuario</span>
              </button>

              <form class="search-form" role="search" @submit.prevent="buscar">
                <label class="visually-hidden" for="buscar-estudiante">Buscar estudiante</label>
                <div class="input-group search-control">
                  <input
                    id="buscar-estudiante"
                    v-model.trim="busqueda"
                    type="search"
                    class="form-control search-input"
                    placeholder="Nombre o apellido"
                  />
                  <button type="submit" class="btn-search">
                    <i class="bi bi-search me-2" aria-hidden="true"></i>
                    Buscar
                  </button>
                </div>
              </form>
            </div>
          </header>

          <div v-if="mensaje" class="alert alert-success alert-dismissible fade show" role="status">
            {{ mensaje }}
            <button
              type="button"
              class="btn-close"
              aria-label="Cerrar"
              @click="mensaje = ''"
            ></button>
          </div>

          <div
            v-if="errorCarga"
            class="alert alert-danger d-flex justify-content-between align-items-center"
            role="alert"
          >
            <span>{{ errorCarga }}</span>
            <button type="button" class="btn btn-sm btn-outline-danger" @click="cargarUsuarios">
              Reintentar
            </button>
          </div>

          <div class="table-responsive">
            <table class="table align-middle table-hover gestion-table mb-0">
              <thead>
                <tr>
                  <th scope="col">ID</th>
                  <th scope="col">Nombre</th>
                  <th scope="col">Apellidos</th>
                  <th scope="col">Grupo</th>
                  <th scope="col">Rol</th>
                  <th scope="col" class="text-center">Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="cargando">
                  <td colspan="6" class="text-center py-5 text-secondary">
                    <span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
                    Cargando usuarios…
                  </td>
                </tr>
                <tr v-else-if="!filasPagina.length">
                  <td colspan="6" class="text-center py-5 text-secondary">
                    {{
                      usuariosFiltrados.length
                        ? 'No hay registros en esta página.'
                        : 'No se encontraron usuarios.'
                    }}
                  </td>
                </tr>
                <tr v-for="usuario in filasPagina" v-else :key="usuario.Id_estudiante">
                  <td>{{ usuario.Id_estudiante }}</td>
                  <td>{{ usuario.Nombre || '—' }}</td>
                  <td>{{ usuario.Apellidos || '—' }}</td>
                  <td>{{ usuario.Grupo || '—' }}</td>
                  <td>
                    <span
                      class="badge rounded-pill"
                      :class="usuario.Rol === 'admin' ? 'text-bg-primary' : 'text-bg-light'"
                    >
                      {{ usuario.Rol === 'admin' ? 'Administrador' : 'Alumno' }}
                    </span>
                  </td>
                  <td class="text-center">
                    <div class="d-inline-flex gap-2">
                      <button
                        type="button"
                        class="btn btn-sm btn-outline-warning action-button"
                        :aria-label="`Modificar a ${usuario.Nombre} ${usuario.Apellidos}`"
                        title="Modificar"
                        @click="abrirEdicion(usuario)"
                      >
                        <i class="bi bi-pencil-fill" aria-hidden="true"></i>
                      </button>
                      <button
                        type="button"
                        class="btn btn-sm btn-outline-danger action-button"
                        :aria-label="`Eliminar a ${usuario.Nombre} ${usuario.Apellidos}`"
                        title="Eliminar"
                        @click="abrirBaja(usuario)"
                      >
                        <i class="bi bi-trash-fill" aria-hidden="true"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <footer
            class="d-flex flex-column flex-sm-row align-items-center justify-content-between gap-3 pt-3"
          >
            <div class="d-flex align-items-center gap-2 text-secondary small">
              <label for="tamano-pagina">Elementos por página:</label>
              <select
                id="tamano-pagina"
                v-model.number="tamanoPagina"
                class="form-select form-select-sm page-size"
              >
                <option :value="10">10</option>
                <option :value="20">20</option>
                <option :value="50">50</option>
              </select>
            </div>
            <nav class="d-flex align-items-center gap-2" aria-label="Paginación de usuarios">
              <span class="text-secondary small">
                {{ inicioPagina }}–{{ finPagina }} de {{ usuariosFiltrados.length }}
              </span>
              <button
                type="button"
                class="btn btn-sm btn-outline-secondary"
                aria-label="Página anterior"
                :disabled="paginaActual <= 1"
                @click="paginaActual--"
              >
                <i class="bi bi-chevron-left" aria-hidden="true"></i>
              </button>
              <button
                type="button"
                class="btn btn-sm btn-outline-secondary"
                aria-label="Página siguiente"
                :disabled="paginaActual >= totalPaginas"
                @click="paginaActual++"
              >
                <i class="bi bi-chevron-right" aria-hidden="true"></i>
              </button>
            </nav>
          </footer>
        </div>
      </section>
    </div>
  </main>

  <template v-if="modal">
    <div class="modal-backdrop fade show" @click.self="cerrarModal"></div>
    <div
      class="modal fade show d-block"
      tabindex="-1"
      role="dialog"
      aria-modal="true"
      @keydown.esc="cerrarModal"
    >
      <div
        class="modal-dialog modal-dialog-centered modal-lg"
        :class="{ 'modal-sm': modal === 'baja' || modal === 'confirmar-alta' }"
      >
        <div class="modal-content border-0 rounded-4 shadow-lg">
          <template v-if="modal === 'alta'">
            <form ref="formAlta" @submit.prevent="prepararAlta">
              <div class="modal-header border-0 pb-0">
                <div>
                  <h2 class="modal-title fs-4 fw-bold text-primary">Agregar usuario</h2>
                  <p class="text-secondary mb-0 small">
                    Completa los datos para registrar un usuario.
                  </p>
                </div>
                <button
                  type="button"
                  class="btn-close"
                  aria-label="Cerrar"
                  @click="cerrarModal"
                ></button>
              </div>
              <div class="modal-body pt-4">
                <div class="row g-3">
                  <div class="col-md-6">
                    <label for="alta-id" class="form-label fw-semibold">ID del alumno</label>
                    <input
                      id="alta-id"
                      v-model.number="formulario.Id_estudiante"
                      type="number"
                      min="1"
                      class="form-control"
                      required
                    />
                  </div>
                  <div class="col-md-6">
                    <label for="alta-nombre" class="form-label fw-semibold">Nombre</label>
                    <input
                      id="alta-nombre"
                      v-model.trim="formulario.Nombre"
                      type="text"
                      class="form-control"
                      required
                    />
                  </div>
                  <div class="col-md-6">
                    <label for="alta-apellidos" class="form-label fw-semibold">Apellidos</label>
                    <input
                      id="alta-apellidos"
                      v-model.trim="formulario.Apellidos"
                      type="text"
                      class="form-control"
                      required
                    />
                  </div>
                  <div class="col-md-6">
                    <label for="alta-grupo" class="form-label fw-semibold">Grupo</label>
                    <input
                      id="alta-grupo"
                      v-model.trim="formulario.Grupo"
                      type="text"
                      class="form-control"
                      required
                    />
                  </div>
                  <div class="col-md-6">
                    <label for="alta-contrasena" class="form-label fw-semibold">Contraseña</label>
                    <input
                      id="alta-contrasena"
                      v-model="formulario.Contrasena"
                      type="password"
                      class="form-control"
                      autocomplete="new-password"
                      required
                    />
                  </div>
                  <div class="col-md-6">
                    <label for="alta-rol" class="form-label fw-semibold">Rol</label>
                    <select id="alta-rol" v-model="formulario.Rol" class="form-select" required>
                      <option disabled value="">Seleccione una opción</option>
                      <option value="user">Alumno</option>
                      <option value="admin">Administrador</option>
                    </select>
                  </div>
                </div>
                <p v-if="errorModal" class="alert alert-danger mt-3 mb-0" role="alert">
                  {{ errorModal }}
                </p>
              </div>
              <div class="modal-footer border-0 pt-0">
                <button
                  type="button"
                  class="btn btn-outline-secondary rounded-pill px-4"
                  @click="cerrarModal"
                >
                  Cancelar
                </button>
                <button type="submit" class="btn btn-primary rounded-pill px-4">
                  Continuar
                  <i class="bi bi-arrow-right ms-1" aria-hidden="true"></i>
                </button>
              </div>
            </form>
          </template>

          <template v-else-if="modal === 'confirmar-alta'">
            <div class="modal-body text-center p-4 p-md-5">
              <div class="confirm-icon confirm-icon-primary mx-auto mb-3">
                <i class="bi bi-person-plus-fill" aria-hidden="true"></i>
              </div>
              <h2 class="fs-4 fw-bold mb-2">¿Registrar este usuario?</h2>
              <p class="text-secondary mb-4">
                Se agregará a
                <strong>{{ formulario.Nombre }} {{ formulario.Apellidos }}</strong> (ID
                {{ formulario.Id_estudiante }}).
              </p>
              <p v-if="errorModal" class="alert alert-danger" role="alert">{{ errorModal }}</p>
              <div class="d-flex flex-column flex-sm-row justify-content-center gap-2">
                <button
                  type="button"
                  class="btn btn-outline-secondary rounded-pill px-4"
                  :disabled="guardando"
                  @click="modal = 'alta'"
                >
                  Revisar datos
                </button>
                <button
                  type="button"
                  class="btn btn-primary rounded-pill px-4"
                  :disabled="guardando"
                  @click="confirmarAlta"
                >
                  <span
                    v-if="guardando"
                    class="spinner-border spinner-border-sm me-2"
                    aria-hidden="true"
                  ></span>
                  Sí, registrar
                </button>
              </div>
            </div>
          </template>

          <template v-else-if="modal === 'edicion'">
            <form @submit.prevent="guardarEdicion">
              <div class="modal-header border-0 pb-0">
                <div>
                  <h2 class="modal-title fs-4 fw-bold text-primary">Modificar usuario</h2>
                  <p class="text-secondary mb-0 small">
                    Actualiza los datos del usuario seleccionado.
                  </p>
                </div>
                <button
                  type="button"
                  class="btn-close"
                  aria-label="Cerrar"
                  @click="cerrarModal"
                ></button>
              </div>
              <div class="modal-body pt-4">
                <div class="row g-3">
                  <div class="col-md-6">
                    <label for="edicion-id" class="form-label fw-semibold"
                      >ID actual del alumno</label
                    >
                    <input
                      id="edicion-id"
                      :value="formulario.Id_estudiante"
                      type="number"
                      class="form-control"
                      readonly
                    />
                  </div>
                  <div class="col-md-6">
                    <label for="edicion-nombre" class="form-label fw-semibold">Nombre</label>
                    <input
                      id="edicion-nombre"
                      v-model.trim="formulario.Nombre"
                      type="text"
                      class="form-control"
                      required
                    />
                  </div>
                  <div class="col-md-6">
                    <label for="edicion-apellidos" class="form-label fw-semibold">Apellidos</label>
                    <input
                      id="edicion-apellidos"
                      v-model.trim="formulario.Apellidos"
                      type="text"
                      class="form-control"
                      required
                    />
                  </div>
                  <div class="col-md-6">
                    <label for="edicion-grupo" class="form-label fw-semibold">Grupo</label>
                    <input
                      id="edicion-grupo"
                      v-model.trim="formulario.Grupo"
                      type="text"
                      class="form-control"
                      required
                    />
                  </div>
                  <div class="col-md-6">
                    <label for="edicion-contrasena" class="form-label fw-semibold"
                      >Contraseña</label
                    >
                    <input
                      id="edicion-contrasena"
                      v-model="formulario.Contrasena"
                      type="password"
                      class="form-control"
                      autocomplete="new-password"
                      required
                    />
                  </div>
                  <div class="col-md-6">
                    <label for="edicion-rol" class="form-label fw-semibold">Rol</label>
                    <select id="edicion-rol" v-model="formulario.Rol" class="form-select" required>
                      <option disabled value="">Seleccione una opción</option>
                      <option value="user">Alumno</option>
                      <option value="admin">Administrador</option>
                    </select>
                  </div>
                </div>
                <p v-if="errorModal" class="alert alert-danger mt-3 mb-0" role="alert">
                  {{ errorModal }}
                </p>
              </div>
              <div class="modal-footer border-0 pt-0">
                <button
                  type="button"
                  class="btn btn-outline-secondary rounded-pill px-4"
                  :disabled="guardando"
                  @click="cerrarModal"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  class="btn btn-primary rounded-pill px-4"
                  :disabled="guardando"
                >
                  <span
                    v-if="guardando"
                    class="spinner-border spinner-border-sm me-2"
                    aria-hidden="true"
                  ></span>
                  Guardar cambios
                </button>
              </div>
            </form>
          </template>

          <template v-else-if="modal === 'baja'">
            <div class="modal-body text-center p-4 p-md-5">
              <div class="confirm-icon confirm-icon-danger mx-auto mb-3">
                <i class="bi bi-trash3-fill" aria-hidden="true"></i>
              </div>
              <h2 class="fs-4 fw-bold mb-2">¿Eliminar usuario?</h2>
              <p class="text-secondary mb-4">
                Se eliminará a
                <strong
                  >{{ usuarioSeleccionado?.Nombre }} {{ usuarioSeleccionado?.Apellidos }}</strong
                >. Esta acción no se puede deshacer.
              </p>
              <p v-if="errorModal" class="alert alert-danger" role="alert">{{ errorModal }}</p>
              <div class="d-flex flex-column flex-sm-row justify-content-center gap-2">
                <button
                  type="button"
                  class="btn btn-outline-secondary rounded-pill px-4"
                  :disabled="guardando"
                  @click="cerrarModal"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  class="btn btn-danger rounded-pill px-4"
                  :disabled="guardando"
                  @click="confirmarBaja"
                >
                  <span
                    v-if="guardando"
                    class="spinner-border spinner-border-sm me-2"
                    aria-hidden="true"
                  ></span>
                  Sí, eliminar
                </button>
              </div>
            </div>
          </template>
        </div>
      </div>
    </div>
  </template>
</template>

<script>
import api from '@/services/api'
import url from '@/services/apiUrls'

const usuarioVacio = () => ({
  Id_estudiante: null,
  Nombre: '',
  Apellidos: '',
  Grupo: '',
  Contrasena: '',
  Rol: '',
})

export default {
  name: 'GestionUser',
  data() {
    return {
      usuarios: [],
      busqueda: '',
      paginaActual: 1,
      tamanoPagina: 10,
      cargando: false,
      guardando: false,
      errorCarga: '',
      errorModal: '',
      mensaje: '',
      modal: '',
      formulario: usuarioVacio(),
      usuarioSeleccionado: null,
    }
  },
  computed: {
    usuariosFiltrados() {
      const termino = this.busqueda.toLocaleLowerCase()
      if (!termino) return this.usuarios

      return this.usuarios.filter((usuario) =>
        [usuario.Id_estudiante, usuario.Nombre, usuario.Apellidos, usuario.Grupo, usuario.Rol].some(
          (valor) =>
            String(valor ?? '')
              .toLocaleLowerCase()
              .includes(termino),
        ),
      )
    },
    totalPaginas() {
      return Math.max(1, Math.ceil(this.usuariosFiltrados.length / this.tamanoPagina))
    },
    filasPagina() {
      const inicio = (this.paginaActual - 1) * this.tamanoPagina
      return this.usuariosFiltrados.slice(inicio, inicio + this.tamanoPagina)
    },
    inicioPagina() {
      return this.usuariosFiltrados.length ? (this.paginaActual - 1) * this.tamanoPagina + 1 : 0
    },
    finPagina() {
      return Math.min(this.paginaActual * this.tamanoPagina, this.usuariosFiltrados.length)
    },
  },
  watch: {
    busqueda() {
      this.paginaActual = 1
    },
    tamanoPagina() {
      this.paginaActual = 1
    },
  },
  mounted() {
    this.cargarUsuarios()
  },
  methods: {
    async cargarUsuarios() {
      this.cargando = true
      this.errorCarga = ''

      try {
        const respuesta = await api.apiRequest('get', url.consultarUsuarios)
        if (!Array.isArray(respuesta)) {
          throw new Error('La respuesta del servidor no contiene una lista de usuarios.')
        }

        this.usuarios = respuesta.map((usuario) => ({
          Id_estudiante: usuario.id_estudiante ?? usuario.Id_estudiante,
          Nombre: usuario.nombre ?? usuario.Nombre ?? '',
          Apellidos: usuario.apellidos ?? usuario.Apellidos ?? '',
          Grupo: usuario.grupo ?? usuario.Grupo ?? '',
          Contrasena: usuario.contrasena ?? usuario.Contrasena ?? '',
          Rol: usuario.rol ?? usuario.Rol ?? '',
        }))
        this.paginaActual = Math.min(this.paginaActual, this.totalPaginas)
      } catch (error) {
        this.errorCarga = error.message || 'No se pudieron cargar los usuarios.'
      } finally {
        this.cargando = false
      }
    },
    buscar() {
      this.paginaActual = 1
    },
    abrirAlta() {
      this.formulario = usuarioVacio()
      this.errorModal = ''
      this.modal = 'alta'
    },
    abrirEdicion(usuario) {
      this.usuarioSeleccionado = usuario
      this.formulario = { ...usuario }
      this.errorModal = ''
      this.modal = 'edicion'
    },
    abrirBaja(usuario) {
      this.usuarioSeleccionado = usuario
      this.errorModal = ''
      this.modal = 'baja'
    },
    prepararAlta() {
      if (!this.$refs.formAlta.reportValidity()) return
      this.errorModal = ''
      this.modal = 'confirmar-alta'
    },
    async confirmarAlta() {
      this.guardando = true
      this.errorModal = ''

      try {
        await api.apiRequest('post', url.agregarUsuario, { ...this.formulario })
        this.modal = ''
        this.mensaje = 'Usuario registrado con éxito.'
        this.paginaActual = 1
        await this.cargarUsuarios()
      } catch (error) {
        this.errorModal = error.message || 'No se pudo registrar el usuario.'
      } finally {
        this.guardando = false
      }
    },
    async guardarEdicion() {
      this.guardando = true
      this.errorModal = ''

      try {
        await api.apiRequest('post', url.modificarUsuario, { ...this.formulario })
        this.modal = ''
        this.mensaje = 'Usuario actualizado con éxito.'
        await this.cargarUsuarios()
      } catch (error) {
        this.errorModal = error.message || 'No se pudieron guardar los cambios.'
      } finally {
        this.guardando = false
      }
    },
    async confirmarBaja() {
      if (!this.usuarioSeleccionado) return

      this.guardando = true
      this.errorModal = ''

      try {
        await api.apiRequest('post', url.eliminarUsuario, {
          Id_estudiante: this.usuarioSeleccionado.Id_estudiante,
        })
        this.usuarios = this.usuarios.filter(
          (usuario) => usuario.Id_estudiante !== this.usuarioSeleccionado.Id_estudiante,
        )
        this.paginaActual = Math.min(this.paginaActual, this.totalPaginas)
        this.modal = ''
        this.usuarioSeleccionado = null
        this.mensaje = 'Usuario eliminado con éxito.'
      } catch (error) {
        this.errorModal = error.message || 'No se pudo eliminar el usuario.'
      } finally {
        this.guardando = false
      }
    },
    cerrarModal() {
      if (this.guardando) return
      this.modal = ''
      this.errorModal = ''
      this.usuarioSeleccionado = null
    },
  },
}
</script>

<style scoped>
.gestion-navbar .navbar-brand {
  color: #233f5b !important;
  font-size: 1.15rem;
  font-weight: 700;
}

.gestion-navbar .navbar-brand:hover {
  transform: none;
}

.gestion-page {
  min-height: calc(100vh - 56px);
  padding: 2rem 1rem 3rem;
}

.gestion-container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}

.page-title {
  color: #233f5b;
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 700;
}

.page-subtitle {
  color: #64748b;
}

.gestion-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem;
  border: 1px solid #e6edf5;
  border-radius: 1rem;
  background: #f8fafc;
}

.btn-add-user,
.btn-search {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  color: #fff;
  font-weight: 700;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    background-color 0.2s ease;
}

.btn-add-user {
  gap: 0.7rem;
  padding: 0.55rem 1.2rem 0.55rem 0.65rem;
  border: 0;
  border-radius: 0.8rem;
  background: linear-gradient(135deg, #0d6efd, #2458c6);
  box-shadow: 0 5px 14px rgba(13, 110, 253, 0.2);
}

.add-user-icon {
  display: grid;
  width: 34px;
  height: 34px;
  place-items: center;
  border-radius: 0.6rem;
  background: rgba(255, 255, 255, 0.18);
  font-size: 1.05rem;
}

.btn-add-user:hover,
.btn-search:hover {
  color: #fff;
  transform: translateY(-1px);
}

.btn-add-user:hover {
  box-shadow: 0 8px 18px rgba(13, 110, 253, 0.28);
}

.btn-add-user:focus-visible,
.btn-search:focus-visible {
  outline: 3px solid rgba(13, 110, 253, 0.3);
  outline-offset: 3px;
}

.search-form {
  width: min(100%, 410px);
}

.search-control {
  min-height: 48px;
}

.search-input {
  min-width: 0;
  padding-inline: 1rem;
  border-color: #d7e0eb;
  border-radius: 0.75rem 0 0 0.75rem !important;
}

.search-input:focus {
  z-index: 1;
  border-color: #8bb9ff;
  box-shadow: 0 0 0 0.2rem rgba(13, 110, 253, 0.12);
}

.btn-search {
  padding: 0 1.25rem;
  border: 1px solid #0d6efd;
  border-radius: 0 0.75rem 0.75rem 0;
  background: #0d6efd;
  white-space: nowrap;
}

.btn-search:hover {
  background: #0b5ed7;
}

.gestion-table thead th {
  color: #536579;
  font-size: 0.82rem;
  font-weight: 700;
  white-space: nowrap;
}

.gestion-table tbody td {
  color: #334155;
  white-space: nowrap;
}

.action-button {
  width: 34px;
  height: 34px;
  padding: 0;
}

.page-size {
  width: 74px;
}

.confirm-icon {
  display: grid;
  width: 64px;
  height: 64px;
  place-items: center;
  border-radius: 50%;
  font-size: 1.6rem;
}

.confirm-icon-primary {
  color: #0d6efd;
  background: #e7f1ff;
}

.confirm-icon-danger {
  color: #dc3545;
  background: #fce8ea;
}

.modal {
  overflow-y: auto;
}

@media (max-width: 575.98px) {
  .gestion-page {
    padding: 1.5rem 0.75rem 2rem;
  }

  .gestion-toolbar {
    align-items: stretch;
    flex-direction: column;
  }

  .btn-add-user,
  .search-form {
    width: 100%;
  }
}
</style>
