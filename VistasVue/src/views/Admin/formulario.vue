<template>
  <div class="bg-primary text-white text-center py-4 mb-4 shadow-sm">
    <h1 class="h3 fw-bold m-0">I. FACTORES CONDICIONANTES B&Aacute;SICOS</h1>
  </div>
  <div class="contenedor">
    <!-- Página 1 -->
    <div class="pagina" id="pagina1">
      <form novalidate @submit.prevent="siguiente">
        <div class="card shadow-lg rounded-4 border-0">
          <div class="card-body p-4">
            <fieldset class="border-0 p-0 m-0" aria-labelledby="descriptivos-title">
              <h4 id="descriptivos-title" class="card-title text-secondary border-bottom pb-2 mb-4">
                Descriptivos de la Persona
              </h4>

              <div
                v-if="mostrarErrores && camposFaltantes.length"
                id="validation-alert"
                class="alert alert-danger validation-alert d-flex align-items-start gap-3"
                role="alert"
                aria-live="assertive"
              >
                <i class="bi bi-exclamation-triangle-fill fs-5" aria-hidden="true"></i>
                <div>
                  <p class="fw-bold mb-1">Faltan datos obligatorios</p>
                  <p class="mb-0">
                    Completa: {{ camposFaltantes.map((campo) => campo.label).join(', ') }}.
                  </p>
                </div>
              </div>

              <div class="row">
                <div class="col-md-6 mb-3">
                  <label for="folio" class="form-label fw-semibold">Folio:</label>
                  <div class="input-group">
                    <span class="input-group-text" aria-hidden="true"
                      ><i class="bi bi-hash"></i
                    ></span>
                    <input
                      ref="folio"
                      type="text"
                      v-model="folio"
                      id="folio"
                      name="folio"
                      class="form-control"
                      :class="{ 'is-invalid': campoInvalido('folio') }"
                      :aria-invalid="campoInvalido('folio')"
                      :aria-describedby="
                        mostrarErrores && camposFaltantes.length ? 'validation-alert' : null
                      "
                      required
                    />
                  </div>
                </div>

                <div class="col-md-6 mb-3">
                  <label for="fecha" class="form-label fw-semibold">Fecha:</label>
                  <div class="input-group">
                    <span class="input-group-text" aria-hidden="true"
                      ><i class="bi bi-calendar"></i
                    ></span>
                    <input
                      ref="fecha"
                      type="date"
                      v-model="fecha"
                      id="fecha"
                      name="fecha"
                      class="form-control"
                      :class="{ 'is-invalid': campoInvalido('fecha') }"
                      :aria-invalid="campoInvalido('fecha')"
                      :aria-describedby="
                        mostrarErrores && camposFaltantes.length ? 'validation-alert' : null
                      "
                      required
                    />
                  </div>
                </div>

                <div class="col-md-6 mb-3">
                  <label for="nombre" class="form-label fw-semibold">Nombre:</label>
                  <div class="input-group">
                    <span class="input-group-text" aria-hidden="true"
                      ><i class="bi bi-person"></i
                    ></span>
                    <input
                      ref="nombre"
                      type="text"
                      v-model="nombre"
                      id="nombre"
                      name="nombre"
                      class="form-control"
                      :class="{ 'is-invalid': campoInvalido('nombre') }"
                      :aria-invalid="campoInvalido('nombre')"
                      :aria-describedby="
                        mostrarErrores && camposFaltantes.length ? 'validation-alert' : null
                      "
                      required
                    />
                  </div>
                </div>

                <div class="col-md-6 mb-3">
                  <label for="apellidos" class="form-label fw-semibold">Apellidos:</label>
                  <div class="input-group">
                    <span class="input-group-text" aria-hidden="true"
                      ><i class="bi bi-people"></i
                    ></span>
                    <input
                      ref="apellidos"
                      type="text"
                      id="apellidos"
                      v-model="apellidos"
                      name="apellidos"
                      class="form-control"
                      :class="{ 'is-invalid': campoInvalido('apellidos') }"
                      :aria-invalid="campoInvalido('apellidos')"
                      :aria-describedby="
                        mostrarErrores && camposFaltantes.length ? 'validation-alert' : null
                      "
                      required
                    />
                  </div>
                </div>

                <div class="col-md-6 mb-3">
                  <label for="edad" class="form-label fw-semibold">Edad:</label>
                  <div class="input-group">
                    <span class="input-group-text" aria-hidden="true"
                      ><i class="bi bi-123"></i
                    ></span>
                    <input
                      ref="edad"
                      type="number"
                      v-model="edad"
                      id="edad"
                      name="edad"
                      class="form-control"
                      :class="{ 'is-invalid': campoInvalido('edad') }"
                      :aria-invalid="campoInvalido('edad')"
                      :aria-describedby="
                        mostrarErrores && camposFaltantes.length ? 'validation-alert' : null
                      "
                      required
                    />
                  </div>
                </div>

                <div class="col-md-6 mb-3">
                  <label for="sexo" class="form-label fw-semibold">Sexo:</label>
                  <div class="input-group">
                    <span class="input-group-text" aria-hidden="true"
                      ><i class="bi bi-person-vcard"></i
                    ></span>
                    <select
                      ref="sexo"
                      id="sexo"
                      name="sexo"
                      class="form-select"
                      :class="{ 'is-invalid': campoInvalido('sexo') }"
                      :aria-invalid="campoInvalido('sexo')"
                      :aria-describedby="
                        mostrarErrores && camposFaltantes.length ? 'validation-alert' : null
                      "
                      v-model="sexo"
                      required
                    >
                      <option value="">Seleccione una opci&oacute;n</option>
                      <option value="Masculino">Masculino</option>
                      <option value="Femenino">Femenino</option>
                      <option value="Prefiero no Contestar">Prefiero no Contestar</option>
                    </select>
                  </div>
                </div>

                <div class="col-md-6 mb-3">
                  <label for="estadocivil" class="form-label fw-semibold">Estado Civil:</label>
                  <div class="input-group">
                    <span class="input-group-text" aria-hidden="true"
                      ><i class="bi bi-heart"></i
                    ></span>
                    <select
                      ref="estado_civil"
                      id="estadocivil"
                      name="estadocivil"
                      v-model="estado_civil"
                      class="form-select"
                      :class="{ 'is-invalid': campoInvalido('estado_civil') }"
                      :aria-invalid="campoInvalido('estado_civil')"
                      :aria-describedby="
                        mostrarErrores && camposFaltantes.length ? 'validation-alert' : null
                      "
                      required
                    >
                      <option value="">Seleccione una opci&oacute;n</option>
                      <option value="Soltero">Soltero</option>
                      <option value="Casado">Casado</option>
                      <option value="Divorciado">Divorciado</option>
                      <option value="Union Libre">Union Libre</option>
                      <option value="Viudo">Viudo</option>
                      <option value="Otro">Otro</option>
                    </select>
                  </div>
                </div>

                <div class="col-md-6 mb-3">
                  <label for="escolaridad" class="form-label fw-semibold">Escolaridad:</label>
                  <div class="input-group">
                    <span class="input-group-text" aria-hidden="true"
                      ><i class="bi bi-mortarboard"></i
                    ></span>
                    <select
                      ref="escolaridad"
                      id="escolaridad"
                      name="escolaridad"
                      v-model="escolaridad"
                      class="form-select"
                      :class="{ 'is-invalid': campoInvalido('escolaridad') }"
                      :aria-invalid="campoInvalido('escolaridad')"
                      :aria-describedby="
                        mostrarErrores && camposFaltantes.length ? 'validation-alert' : null
                      "
                      required
                    >
                      <option value="">Seleccione una opci&oacute;n</option>
                      <option value="Prescolar">Prescolar</option>
                      <option value="Primaria">Primaria</option>
                      <option value="Secundaria">Secundaria</option>
                      <option value="Media Superior">Media Superior</option>
                      <option value="Superior">Superior</option>
                      <option value="Otro">Otro</option>
                    </select>
                  </div>
                </div>

                <div class="col-12 mb-3">
                  <label for="empresa" class="form-label fw-semibold">Empresa:</label>
                  <div class="input-group">
                    <span class="input-group-text" aria-hidden="true"
                      ><i class="bi bi-building"></i
                    ></span>
                    <input
                      ref="nombre_empresa"
                      type="text"
                      id="empresa"
                      name="empresa"
                      v-model="nombre_empresa"
                      class="form-control"
                      :class="{ 'is-invalid': campoInvalido('nombre_empresa') }"
                      :aria-invalid="campoInvalido('nombre_empresa')"
                      :aria-describedby="
                        mostrarErrores && camposFaltantes.length ? 'validation-alert' : null
                      "
                      required
                    />
                  </div>
                </div>
              </div>
            </fieldset>
          </div>
        </div>
        <div class="navegacion d-flex justify-content-end gap-3 mt-4">
          <router-link
            :to="homeRoute"
            class="btn btn-outline-secondary btn-lg rounded-pill px-4 me-2"
          >
            <i class="bi bi-arrow-left me-2"></i> Regresar
          </router-link>
          <button
            type="submit"
            class="btn btn-primary btn-lg rounded-pill px-4 shadow-sm"
            :disabled="guardando"
          >
            <span
              v-if="guardando"
              class="spinner-border spinner-border-sm me-2"
              aria-hidden="true"
            ></span>
            {{ guardando ? 'Guardando...' : 'Siguiente' }}
            <i v-if="!guardando" class="bi bi-arrow-right ms-2"></i>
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
      id_trabajador: null,
      nombre: null,
      apellidos: null,
      edad: null,
      sexo: null,
      estado_civil: null,
      escolaridad: null,
      id_empresa: null,
      nombre_empresa: null,
      folio: null,
      fecha: null,
      respuesta: null,
      id_pregunta: null,
      mostrarErrores: false,
      guardando: false,
    }
  },
  computed: {
    homeRoute() {
      const session = JSON.parse(localStorage.getItem('userSession') || 'null')

      if (session?.rol === 'user') return { name: 'inicioalumno' }
      if (session?.rol === 'admin') return { name: 'inicioadmin' }
      return { name: 'login' }
    },
    camposFaltantes() {
      return [
        { id: 'folio', label: 'Folio', value: this.folio },
        { id: 'fecha', label: 'Fecha', value: this.fecha },
        { id: 'nombre', label: 'Nombre', value: this.nombre },
        { id: 'apellidos', label: 'Apellidos', value: this.apellidos },
        { id: 'edad', label: 'Edad', value: this.edad },
        { id: 'sexo', label: 'Sexo', value: this.sexo },
        { id: 'estado_civil', label: 'Estado civil', value: this.estado_civil },
        { id: 'escolaridad', label: 'Escolaridad', value: this.escolaridad },
        { id: 'nombre_empresa', label: 'Empresa', value: this.nombre_empresa },
      ].filter((campo) => campo.value == null || String(campo.value).trim() === '')
    },
  },
  methods: {
    campoInvalido(id) {
      return this.mostrarErrores && this.camposFaltantes.some((campo) => campo.id === id)
    },
    async siguiente() {
      if (this.guardando) return

      if (this.camposFaltantes.length) {
        this.mostrarErrores = true
        const primerCampo = this.camposFaltantes[0]
        this.$nextTick(() => this.$refs[primerCampo.id]?.focus())
        return
      }
      this.mostrarErrores = false

      var Trabajador = {
        id_trabajador: this.id_trabajador,
        nombre: this.nombre,
        apellidos: this.apellidos,
        edad: this.edad,
        sexo: this.sexo,
        estado_civil: this.estado_civil,
        escolaridad: this.escolaridad,
        id_empresa: this.id_empresa,
      }
      var Empresa = {
        id_empresa: this.id_empresa,
        nombre: this.nombre_empresa,
      }
      var Formulario = [
        {
          id_formulario: this.id_empresa,
          folio: this.folio,
          fecha: this.fecha,
          respuesta: this.respuesta,
          id_trabajador: this.id_trabajador,
          id_pregunta: this.id_pregunta,
        },
      ]

      var CapturaFormulario = {
        Trabajador,
        Empresa,
        Formulario,
      }
      console.log(CapturaFormulario)
      this.guardando = true
      try {
        const res = await api.apiRequest('post', url.guardarDatosFormulario, CapturaFormulario)

        console.log(res)

        if (!res) {
          alert('No fue posible guardar los datos del formulario.')
          return
        }

        const formulario = res.formulario ?? res.Formulario ?? Formulario
        const datosFormulario = {
          ...res,
          formulario: formulario.map((item) => ({ ...item, fecha: this.fecha })),
        }
        localStorage.setItem('DatosFormulario', JSON.stringify(datosFormulario))

        //Captura de preguntas de formulario
        this.$router.push('/formulario2')
      } finally {
        this.guardando = false
      }
    },
  },
}
</script>

<style scoped>
.validation-alert {
  border: 0;
  border-left: 0.3rem solid var(--bs-danger);
  border-radius: 0.75rem;
  box-shadow: 0 0.35rem 1rem rgba(33, 37, 41, 0.08);
}
</style>
