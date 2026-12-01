<template>
  <nav class="navbar navbar-expand-md sticky-top site-navbar">
    <div class="container-fluid">
      <router-link :to="homeRoute" class="navbar-brand ms-2">
        <span class="web-color">
          <i :class="['bi', icon, 'me-2']" aria-hidden="true"></i>
          {{ title }}
        </span>
      </router-link>

      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#site-navbar-menu"
        aria-controls="site-navbar-menu"
        aria-expanded="false"
        aria-label="Abrir menú de navegación"
      >
        <i class="bi bi-list" aria-hidden="true"></i>
      </button>

      <div id="site-navbar-menu" class="collapse navbar-collapse">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item">
            <router-link to="/guia" class="nav-link">
              <i class="bi bi-book me-2" aria-hidden="true"></i>
              Guía de Evaluación
            </router-link>
          </li>
          <li class="nav-item">
            <router-link to="/ayuda" class="nav-link">
              <i class="bi bi-question-circle me-2" aria-hidden="true"></i>
              Ayuda
            </router-link>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="#" @click.prevent="logout">
              <i class="bi bi-box-arrow-right me-2" aria-hidden="true"></i>
              Cerrar Sesión
            </a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'SiteNavbar',
  props: {
    title: {
      type: String,
      required: true,
    },
    icon: {
      type: String,
      default: 'bi-grid',
    },
  },
  computed: {
    homeRoute() {
      const session = JSON.parse(localStorage.getItem('userSession') || 'null')
      return session?.rol === 'user' ? { name: 'inicioalumno' } : { name: 'inicioadmin' }
    },
  },
  methods: {
    logout() {
      localStorage.removeItem('userSession')
      this.$router.push({ name: 'login' })
    },
  },
}
</script>
