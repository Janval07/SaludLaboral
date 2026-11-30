<template>
  <div id="iniciarsesion" class="questionnaire-page">
    <div
      class="card shadow-lg border-0 rounded-4 mx-auto mt-3 mt-md-5 w-100"
      style="max-width: 800px"
    >
      <div class="card-body p-4 p-md-5">
        <button
          type="button"
          class="btn btn-sm btn-link text-muted text-decoration-none px-0 mb-3"
          :disabled="guardando || enviado"
          @click="salirCuestionario"
        >
          <i class="bi bi-x-circle me-1" aria-hidden="true"></i>
          Salir del cuestionario
        </button>

        <h2 class="fw-bold text-center text-primary mb-4">
          <i class="bi bi-clipboard2-check me-2" aria-hidden="true"></i>
          Cuestionario de Valoración
        </h2>

        <div
          v-if="feedback"
          ref="feedbackAlert"
          class="alert feedback-alert d-flex align-items-start gap-3"
          :class="`alert-${feedback.variant} feedback-alert-${feedback.variant}`"
          :role="feedback.variant === 'success' ? 'status' : 'alert'"
          aria-live="polite"
          tabindex="-1"
        >
          <i class="bi fs-5" :class="feedback.icon" aria-hidden="true"></i>
          <div>
            <p class="fw-bold mb-1">{{ feedback.title }}</p>
            <p class="mb-0">{{ feedback.message }}</p>
          </div>
        </div>

        <div v-if="error" class="alert alert-danger" role="alert">
          {{ error }}
        </div>

        <div v-if="cargando" class="text-center text-muted py-5" role="status">
          <span
            class="spinner-border spinner-border-sm text-primary me-2"
            aria-hidden="true"
          ></span>
          Cargando cuestionario...
        </div>

        <div v-else-if="preguntaActual">
          <div class="mb-4">
            <div class="d-flex justify-content-between text-muted small mb-1">
              <span>Pregunta {{ idPregunta }} de {{ Preguntas.length }}</span>
              <span>{{ progreso }}% Completado</span>
            </div>
            <div
              class="progress"
              style="height: 10px"
              role="progressbar"
              :aria-valuenow="progreso"
              aria-valuemin="0"
              aria-valuemax="100"
              :aria-label="`Progreso del cuestionario: ${progreso}%`"
            >
              <div
                class="progress-bar bg-primary progress-bar-striped progress-bar-animated"
                :style="{ width: `${progreso}%` }"
              ></div>
            </div>
          </div>

          <div class="alert alert-info py-2 rounded-pill text-center mb-4">
            <i class="bi bi-tag-fill me-2" aria-hidden="true"></i>
            {{ preguntaActual.categoriaDescripcion }}
          </div>

          <h4 class="text-dark mb-4">{{ preguntaActual.preguntaDescripcion }}</h4>

          <div class="d-flex flex-column gap-3 mb-4">
            <template v-for="(option, idx) in opcionesActuales" :key="`${option.opcion}-${idx}`">
              <template v-if="option.opcion === 'Booleano'">
                <label
                  class="answer-option list-group-item d-flex align-items-center gap-3 border rounded-3 p-3"
                  :class="{ 'bg-primary-subtle border-primary': Respuesta === 'Si' }"
                  :for="`radioSi-${idx}`"
                >
                  <input
                    :id="`radioSi-${idx}`"
                    v-model="Respuesta"
                    class="form-check-input flex-shrink-0 m-0"
                    type="radio"
                    :name="'respuesta-' + idPregunta"
                    value="Si"
                  />
                  <span class="fw-medium">Sí</span>
                </label>
                <label
                  class="answer-option list-group-item d-flex align-items-center gap-3 border rounded-3 p-3"
                  :class="{ 'bg-primary-subtle border-primary': Respuesta === 'No' }"
                  :for="`radioNo-${idx}`"
                >
                  <input
                    :id="`radioNo-${idx}`"
                    v-model="Respuesta"
                    class="form-check-input flex-shrink-0 m-0"
                    type="radio"
                    :name="'respuesta-' + idPregunta"
                    value="No"
                  />
                  <span class="fw-medium">No</span>
                </label>
              </template>

              <div v-else-if="option.opcion === 'texto'" class="mb-1">
                <label for="text-answer" class="form-label fw-semibold">Respuesta</label>
                <div class="input-group">
                  <span class="input-group-text">
                    <i class="bi bi-pencil" aria-hidden="true"></i>
                  </span>
                  <input
                    id="text-answer"
                    v-model="Respuesta"
                    type="text"
                    class="form-control"
                    placeholder="Escriba su respuesta aquí..."
                  />
                </div>
              </div>

              <label
                v-else
                class="answer-option list-group-item d-flex align-items-center gap-3 border rounded-3 p-3"
                :class="{
                  'bg-primary-subtle border-primary':
                    Respuesta === (option.opcion === 'Sí' ? 'Si' : option.opcion),
                }"
                :for="`radioOption-${idx}`"
              >
                <input
                  :id="`radioOption-${idx}`"
                  v-model="Respuesta"
                  class="form-check-input flex-shrink-0 m-0"
                  type="radio"
                  :name="'respuesta-' + idPregunta"
                  :value="option.opcion === 'Sí' ? 'Si' : option.opcion"
                />
                <span class="fw-medium">{{ option.opcion }}</span>
              </label>
            </template>
          </div>

          <div class="d-flex justify-content-between mt-4">
            <button
              type="button"
              @click="prevQuestion"
              :disabled="idPregunta <= 1 || guardando || enviado"
              class="btn btn-outline-secondary rounded-pill px-4"
            >
              <i class="bi bi-arrow-left me-2" aria-hidden="true"></i>
              Anterior
            </button>
            <button
              v-if="idPregunta < Preguntas.length"
              type="button"
              @click="nextQuestion"
              :disabled="guardando || enviado"
              class="btn btn-primary rounded-pill px-4"
            >
              Siguiente
              <i class="bi bi-arrow-right ms-2" aria-hidden="true"></i>
            </button>
          </div>

          <button
            v-if="idPregunta === Preguntas.length"
            type="button"
            @click="submitAnswers"
            :disabled="guardando || enviado"
            class="btn btn-success w-100 mt-4 py-3 rounded-pill fw-bold shadow-sm"
          >
            <span
              v-if="guardando && !enviado"
              class="spinner-border spinner-border-sm me-2"
              aria-hidden="true"
            ></span>
            <i v-else class="bi bi-check-circle me-2" aria-hidden="true"></i>
            {{
              enviado
                ? 'Cuestionario enviado'
                : guardando
                  ? 'Enviando...'
                  : 'Finalizar y Enviar Cuestionario'
            }}
          </button>
        </div>

        <div v-else-if="!cargando" class="alert alert-warning mb-0" role="status">
          No hay preguntas disponibles para este cuestionario.
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import api from '@/services/api'
import url from '@/services/apiUrls'

export default {
  data() {
    return {
      idPregunta: 1,
      answers: [],
      CapturaRespuestas: null,
      Preguntas: null,
      Opciones: null,
      Respuesta: null,
      cargando: true,
      guardando: false,
      error: null,
      feedback: null,
      enviado: false,
    }
  },
  computed: {
    preguntaActual() {
      return this.Preguntas?.[this.idPregunta - 1] ?? null
    },
    opcionesActuales() {
      return (this.Opciones || []).filter((option) => option.idPregunta == this.idPregunta)
    },
    progreso() {
      return this.Preguntas?.length
        ? Math.round((this.idPregunta / this.Preguntas.length) * 100)
        : 0
    },
  },
  watch: {
    Respuesta() {
      if (this.feedback?.variant === 'warning') {
        this.feedback = null
      }
    },
  },
  methods: {
    async guardarRespuestaActual() {
      const formulario = this.CapturaRespuestas?.formulario ?? this.CapturaRespuestas?.Formulario
      const datosFormulario = formulario?.[0]
      const fecha = datosFormulario?.fecha ?? datosFormulario?.Fecha

      if (!fecha) {
        this.error = 'No se encontró la fecha del formulario. Regresa y selecciónala de nuevo.'
        return false
      }

      const capRes = {
        Id_formulario: 0,
        Folio: datosFormulario.folio ?? datosFormulario.Folio,
        Fecha: fecha,
        Respuesta: this.Respuesta,
        Id_trabajador: this.CapturaRespuestas.trabajador.id_trabajador,
        Id_pregunta: this.idPregunta,
      }

      const res = await api.apiRequest('post', url.guardarRespuestas, capRes)
      if (res > 0) {
        this.answers[this.idPregunta] = this.Respuesta
        this.error = null
        return true
      }

      this.error = 'No fue posible guardar la respuesta. Inténtalo de nuevo.'
      return false
    },
    async nextQuestion() {
      if (this.guardando) return

      this.guardando = true
      try {
        if ((await this.guardarRespuestaActual()) && this.idPregunta < this.Preguntas.length) {
          this.idPregunta++
          this.Respuesta = this.answers[this.idPregunta] ?? null
        }
      } catch (error) {
        this.error = error.message || 'Ocurrió un error al guardar la respuesta.'
      } finally {
        this.guardando = false
      }
    },
    prevQuestion() {
      if (this.idPregunta > 1) {
        this.idPregunta--
        this.Respuesta = this.answers[this.idPregunta] ?? null
        this.error = null
      }
    },
    async submitAnswers() {
      if (this.Respuesta == null || String(this.Respuesta).trim() === '') {
        this.feedback = {
          variant: 'warning',
          icon: 'bi-exclamation-circle-fill',
          title: 'Respuesta pendiente',
          message: 'Contesta la última pregunta antes de enviar el cuestionario.',
        }
        this.$nextTick(() => this.$refs.feedbackAlert?.focus())
        return
      }
      if (this.guardando || this.enviado) return

      this.guardando = true
      try {
        if (!(await this.guardarRespuestaActual())) return

        this.feedback = {
          variant: 'success',
          icon: 'bi-check-circle-fill',
          title: 'Cuestionario enviado',
          message: 'Tus respuestas se guardaron correctamente. Te estamos redirigiendo.',
        }
        this.enviado = true
        localStorage.removeItem('DatosFormulario')
        await this.$nextTick()
        this.$refs.feedbackAlert?.focus()
        await new Promise((resolve) => setTimeout(resolve, 1600))
        await this.$router.push('/')
      } catch (error) {
        this.error = error.message || 'Ocurrió un error al enviar el cuestionario.'
      } finally {
        this.guardando = false
      }
    },
    salirCuestionario() {
      if (confirm('¿Seguro que quieres salir? Perderás las respuestas no guardadas.')) {
        this.$router.push('/')
      }
    },
  },
  beforeCreate() {
    const session = JSON.parse(localStorage.getItem('DatosFormulario'))

    if (session == null) {
      this.$router.push('/')
    }
  },
  async mounted() {
    this.CapturaRespuestas = JSON.parse(localStorage.getItem('DatosFormulario'))

    try {
      this.Preguntas = await api.apiRequest('post', url.obtenerPreguntas, this.CapturaRespuestas)
      this.Opciones = await api.apiRequest('get', url.obtenerOpciones)
    } catch (error) {
      this.error = error.message || 'No fue posible cargar el cuestionario.'
    } finally {
      this.cargando = false
    }
  },
}
</script>

<style scoped>
#iniciarsesion {
  width: 100%;
  min-height: 100vh;
  height: auto;
  margin: 0;
  padding: 1.5rem;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  box-sizing: border-box;
  background-color: hsl(0, 0%, 100%);
  background-image:
    radial-gradient(
      800px circle at 100% 0%,
      hsl(211, 58%, 92%) 15%,
      hsl(210, 86%, 97%) 35%,
      hsl(223, 91%, 95%) 75%,
      hsl(214, 100%, 99%) 80%,
      transparent 100%
    ),
    radial-gradient(
      600px circle at 0% 100%,
      hsl(202, 46%, 92%) 15%,
      hsl(0, 0%, 100%) 35%,
      hsl(210, 100%, 96%) 75%,
      hsl(216, 100%, 99%) 80%,
      transparent 100%
    );
}

.answer-option {
  cursor: pointer;
  transition:
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out;
}

.answer-option:hover {
  background-color: var(--bs-light);
  border-color: var(--bs-primary) !important;
}

.answer-option:focus-within {
  outline: 0;
  box-shadow: 0 0 0 0.25rem rgba(var(--bs-primary-rgb), 0.25);
}

.feedback-alert {
  border: 0;
  border-left: 0.3rem solid currentColor;
  border-radius: 0.75rem;
  box-shadow: 0 0.35rem 1rem rgba(33, 37, 41, 0.08);
  animation: feedback-enter 0.2s ease-out;
}

.feedback-alert-warning {
  border-left-color: var(--bs-warning);
}

.feedback-alert-success {
  border-left-color: var(--bs-success);
}

@keyframes feedback-enter {
  from {
    opacity: 0;
    transform: translateY(-0.25rem);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 575.98px) {
  #iniciarsesion {
    padding: 1rem 0.75rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .feedback-alert {
    animation: none;
  }
}
</style>
