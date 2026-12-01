<template>
  <SiteNavbar title="CENTRO DE AYUDA" icon="bi-life-preserver" />
  <div class="container min-vh-100 d-flex align-items-center ayuda-page">
    <div class="row w-100 justify-content-center">
      <div class="col-12 col-lg-9">
        <div class="card shadow-lg border-0 rounded-4 p-4 p-md-5">
          <div class="card-body text-center">
            <div class="d-flex justify-content-start mb-3">
              <router-link :to="homeRoute" class="btn btn-outline-secondary rounded-pill px-4 py-2">
                <i class="bi bi-arrow-left me-2" aria-hidden="true"></i>Regresar
              </router-link>
            </div>
            <h2 class="fw-bold text-primary mb-3">
              <i class="bi bi-life-preserver me-2" aria-hidden="true"></i>Centro de Ayuda
            </h2>
            <p class="text-muted mb-5">
              ¿Tienes algún problema con el sistema? Nuestro equipo de soporte está aquí para
              ayudarte. Ponte en contacto a través de cualquiera de los siguientes medios:
            </p>

            <div class="row g-4 justify-content-center">
              <div class="col-12 col-md-6">
                <div class="card h-100 border-0 bg-light rounded-4 p-4 text-center">
                  <i class="bi bi-envelope-fill text-primary display-5 mb-3" aria-hidden="true"></i>
                  <h5 class="fw-bold">Correo Electrónico</h5>
                  <div>
                    <a
                      href="mailto:ejemplo@dominio.com"
                      class="btn btn-outline-primary rounded-pill px-4 py-2"
                    >
                      <i class="bi bi-envelope me-2" aria-hidden="true"></i>
                      ejemplo@dominio.com
                    </a>
                  </div>
                </div>
              </div>
              <div class="col-12 col-md-6">
                <div class="card h-100 border-0 bg-light rounded-4 p-4 text-center">
                  <i
                    class="bi bi-telephone-fill text-success display-5 mb-3"
                    aria-hidden="true"
                  ></i>
                  <h5 class="fw-bold">Teléfono</h5>
                  <div>
                    <a
                      href="tel:+1234567890"
                      class="btn btn-outline-secondary rounded-pill px-4 py-2"
                    >
                      <i class="bi bi-telephone me-2" aria-hidden="true"></i>
                      +1 (234) 567-890
                    </a>
                  </div>
                </div>
              </div>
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
.ayuda-page.container {
  padding: 1.5rem 12px;
  background: transparent;
  border-radius: 0;
  box-shadow: none;
}
</style>
