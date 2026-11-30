<template>
  <div class="d-flex align-items-center justify-content-center min-vh-100 bg-light">
    <div
      class="card shadow-lg border-0 rounded-4 p-5 text-center m-3 w-100"
      style="max-width: 500px"
    >
      <i class="bi bi-shield-lock-fill text-danger display-1 mb-4" aria-hidden="true"></i>
      <h2 class="fw-bold text-dark mb-3">Acceso Denegado</h2>
      <p class="text-muted fs-5 mb-4">
        No tienes los permisos necesarios para acceder a esta página. Si crees que esto es un error,
        contacta al administrador del sistema.
      </p>
      <div class="d-flex justify-content-center gap-2 flex-wrap">
        <router-link
          :to="{ name: 'login' }"
          class="btn btn-primary rounded-pill px-4"
          @click.prevent="goToLogin"
        >
          <i class="bi bi-box-arrow-in-right me-2" aria-hidden="true"></i>
          Volver a Iniciar Sesión
        </router-link>
        <router-link :to="homeRoute" class="btn btn-outline-secondary rounded-pill px-4">
          <i class="bi bi-house-door me-2" aria-hidden="true"></i>
          Ir al Inicio
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  computed: {
    homeRoute() {
      const session = JSON.parse(localStorage.getItem('userSession') || 'null')

      if (session?.rol === 'user') return { name: 'inicioalumno' }
      if (session?.rol === 'admin') return { name: 'inicioadmin' }
      return { name: 'login' }
    },
  },
  methods: {
    goToLogin() {
      localStorage.removeItem('userSession')
      this.$router.push({ name: 'login' })
    },
  },
}
</script>
