<template>
  <div class="bg-primary text-white text-center py-4 mb-4 shadow-sm">
    <h1 class="h3 fw-bold m-0">I. FACTORES CONDICIONANTES B&Aacute;SICOS</h1>
  </div>
  <div class="contenedor">
    <!-- Página 1 -->
    <div class="pagina" id="pagina1">
      <div class="card shadow-lg rounded-4 border-0">
        <div class="card-body p-4">
          <fieldset class="border-0 p-0 m-0" aria-labelledby="descriptivos-title">
            <h4 id="descriptivos-title" class="card-title text-secondary border-bottom pb-2 mb-4">
              Descriptivos de la Persona
            </h4>

            <div class="row">
              <div class="col-md-6 mb-3">
                <label for="folio" class="form-label fw-semibold">Folio:</label>
                <div class="input-group">
                  <span class="input-group-text" aria-hidden="true"
                    ><i class="bi bi-hash"></i
                  ></span>
                  <input
                    type="text"
                    v-model="folio"
                    id="folio"
                    name="folio"
                    class="form-control"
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
                    type="date"
                    v-model="fecha"
                    id="fecha"
                    name="fecha"
                    class="form-control"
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
                    type="text"
                    v-model="nombre"
                    id="nombre"
                    name="nombre"
                    class="form-control"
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
                    type="text"
                    id="apellidos"
                    v-model="apellidos"
                    name="apellidos"
                    class="form-control"
                    required
                  />
                </div>
              </div>

              <div class="col-md-6 mb-3">
                <label for="edad" class="form-label fw-semibold">Edad:</label>
                <div class="input-group">
                  <span class="input-group-text" aria-hidden="true"><i class="bi bi-123"></i></span>
                  <input
                    type="number"
                    v-model="edad"
                    id="edad"
                    name="edad"
                    class="form-control"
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
                  <select id="sexo" name="sexo" class="form-select" v-model="sexo" required>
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
                    id="estadocivil"
                    name="estadocivil"
                    v-model="estado_civil"
                    class="form-select"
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
                    id="escolaridad"
                    name="escolaridad"
                    v-model="escolaridad"
                    class="form-select"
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
                    type="text"
                    id="empresa"
                    name="empresa"
                    v-model="nombre_empresa"
                    class="form-control"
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
          to="/InicioAdmin"
          class="btn btn-outline-secondary btn-lg rounded-pill px-4 me-2"
        >
          <i class="bi bi-arrow-left me-2"></i> Regresar
        </router-link>
        <button
          type="button"
          class="btn btn-primary btn-lg rounded-pill px-4 shadow-sm"
          @click="siguiente"
        >
          Siguiente <i class="bi bi-arrow-right ms-2"></i>
        </button>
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
    }
  },

  methods: {
    async siguiente() {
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
      const res = await api.apiRequest('post', url.guardarDatosFormulario, CapturaFormulario)

      console.log(res)

      localStorage.setItem('DatosFormulario', JSON.stringify(res))

      //Captura de preguntas de formulario
      this.$router.push('/formulario2')
    },
  },
}
</script>
