<template>
  <SiteNavbar title="GUÍA DE EVALUACIÓN" icon="bi-book" />
  <div class="container my-5 guia-page">
    <div class="row justify-content-center">
      <div class="col-12 col-md-10">
        <div class="card border-0 shadow-lg rounded-4">
          <div class="card-body p-4 p-md-5">
            <div class="d-flex justify-content-start mb-3">
              <router-link :to="homeRoute" class="btn btn-outline-secondary rounded-pill px-4 py-2">
                <i class="bi bi-arrow-left me-2"></i>Regresar
              </router-link>
            </div>

            <h2 class="text-center fw-bold text-primary mb-2">
              <i class="bi bi-journal-text me-2"></i>Guía de Evaluación
            </h2>
            <p class="text-center text-muted mb-4">
              Consulte el documento oficial para conocer los criterios y el método de valoración de
              los trabajadores (Referente teórico de Dorotea Elizabeth Orem).
            </p>

            <div
              class="ratio ratio-16x9 guia-pdf-viewer border rounded-3 overflow-hidden shadow-sm"
            >
              <embed src="/doc/evaluacion.pdf" type="application/pdf" class="w-100 h-100" />
            </div>

            <div class="d-flex justify-content-center mt-4">
              <a
                href="/doc/evaluacion.pdf"
                class="btn btn-primary rounded-pill px-4 py-2 shadow-sm"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i class="bi bi-box-arrow-up-right me-2"></i>Abrir PDF en pestaña nueva
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import SiteNavbar from '@/components/SiteNavbar.vue'

export default {
  components: { SiteNavbar },
  computed: {
    homeRoute() {
      const session = JSON.parse(localStorage.getItem('userSession') || 'null')

      if (session?.rol === 'user') return { name: 'inicioalumno' }
      if (session?.rol === 'admin') return { name: 'inicioadmin' }
      return { name: 'login' }
    },
  },
}
</script>

<style scoped>
.guia-page.container {
  padding: 0 12px;
  background: transparent;
  border-radius: 0;
  box-shadow: none;
}

.guia-pdf-viewer {
  --bs-aspect-ratio: 65%;
}
</style>
