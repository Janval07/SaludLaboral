<template>
  <SiteNavbar title="INFORMACIÓN DE TRABAJADORES" icon="bi-people" />
  <main class="resultado-page container-fluid">
    <div class="resultado-container">
      <router-link to="/InicioAdmin" class="btn btn-outline-secondary rounded-pill px-4 py-2 mb-4">
        <i class="bi bi-arrow-left me-2" aria-hidden="true"></i>Regresar
      </router-link>

      <div class="card shadow-lg border-0 rounded-4">
        <div class="card-header bg-white border-bottom-0 pt-4">
          <h4 class="fw-bold text-primary">
            <i class="bi bi-table me-2"></i>Información de Trabajadores
          </h4>
        </div>

        <div class="card-body">
          <div class="row g-3 mb-3">
            <div class="col-12 col-md-6">
              <div class="input-group">
                <span class="input-group-text"><i class="bi bi-search"></i></span>
                <input
                  v-model="busqueda"
                  type="search"
                  class="form-control"
                  placeholder="Buscar por nombre o apellido"
                  aria-label="Buscar por nombre o apellido"
                />
              </div>
            </div>
            <div class="col-12 col-md-3">
              <select v-model="filtroSexo" class="form-select" aria-label="Filtrar por sexo">
                <option value="">Todos los sexos</option>
                <option value="Masculino">Masculino</option>
                <option value="Femenino">Femenino</option>
              </select>
            </div>
            <div class="col-12 col-md-3">
              <select
                v-model="filtroValoracion"
                class="form-select"
                aria-label="Filtrar por valoración"
              >
                <option value="">Todas las valoraciones</option>
                <option value="Positiva">Positiva</option>
                <option value="Negativa">Negativa</option>
              </select>
            </div>
          </div>

          <div class="table-responsive">
            <table class="table table-hover table-bordered rounded-lg overflow-hidden shadow-lg">
              <thead class="table-header">
                <tr>
                  <th>#</th>
                  <th>Nombre</th>
                  <th>Apellido</th>
                  <th>Edad</th>
                  <th>Sexo</th>
                  <th>Estado Civil</th>
                  <th>Escolaridad</th>
                  <th>% Valoración</th>
                  <th>Valoración</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="(trabajador, index) in trabajadoresFiltrados"
                  :key="index"
                  class="table-row"
                >
                  <td>{{ index + 1 }}</td>
                  <td>{{ trabajador.nombre }}</td>
                  <td>{{ trabajador.apellidos }}</td>
                  <td>{{ trabajador.edad }}</td>
                  <td>{{ trabajador.sexo }}</td>
                  <td>{{ trabajador.estado_Civil }}</td>
                  <td>{{ trabajador.escolaridad }}</td>
                  <td>{{ Number(trabajador.porcentajeValoracion).toFixed(2) }}%</td>
                  <td>
                    <span
                      class="badge"
                      :class="
                        trabajador.resultadoValoracion === 'Positiva' ? 'bg-success' : 'bg-danger'
                      "
                    >
                      {{ trabajador.resultadoValoracion }}
                    </span>
                  </td>
                </tr>
                <tr v-if="trabajadoresFiltrados.length === 0">
                  <td colspan="9" class="text-center text-muted py-4">
                    No se encontraron trabajadores.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script>
import SiteNavbar from '@/components/SiteNavbar.vue'
import api from '@/services/api'
import url from '@/services/apiUrls'

export default {
  name: 'Resultado',
  components: { SiteNavbar },
  data() {
    return {
      trabajadores: [],
      busqueda: '',
      filtroSexo: '',
      filtroValoracion: '',
    }
  },
  computed: {
    trabajadoresFiltrados() {
      const busqueda = this.busqueda.trim().toLocaleLowerCase()

      return this.trabajadores.filter((trabajador) => {
        const coincideBusqueda =
          !busqueda ||
          `${trabajador.nombre || ''} ${trabajador.apellidos || ''}`
            .toLocaleLowerCase()
            .includes(busqueda)
        const coincideSexo = !this.filtroSexo || trabajador.sexo === this.filtroSexo
        const coincideValoracion =
          !this.filtroValoracion || trabajador.resultadoValoracion === this.filtroValoracion

        return coincideBusqueda && coincideSexo && coincideValoracion
      })
    },
  },
  methods: {},
  async mounted() {
    console.log(url.consultarTrabajador)
    const res = await api.apiRequest('post', url.consultarTrabajador, {})
    this.trabajadores = res
    // console.log(res)
  },
}
</script>

<style>
.resultado-page {
  padding: 2rem 1rem 3rem;
}

.resultado-container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}

.table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  font-family: 'Montserrat', sans-serif;
}

.table-row:hover {
  background-color: #e6f0ff;
}
.table-header {
  background-color: var(--institutional-blue);
  color: white;
  text-shadow: 0 1px 1px rgba(0, 0, 0, 0.2);
}

.table-header th {
  padding: 12px 15px;
  text-align: left;
  font-family: 'DM Sans', sans-serif;
  font-weight: 600;
}

.table-row td {
  padding: 12px 15px;
  border-bottom: 1px solid #e0e0e0;
}

.table-bordered {
  border: 1px solid #dee2e6;
}

.table-bordered th,
.table-bordered td {
  border: 1px solid #dee2e6;
}

.rounded-lg {
  border-radius: 15px;
}

.shadow-lg {
  box-shadow:
    0 10px 15px -3px rgba(0, 0, 0, 0.1),
    0 4px 6px -2px rgba(0, 0, 0, 0.05);
}

@media (max-width: 575.98px) {
  .resultado-page {
    padding: 1.5rem 0.75rem 2rem;
  }
}
</style>
