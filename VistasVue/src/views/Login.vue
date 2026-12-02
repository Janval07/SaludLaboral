<template>
  <div class="container-top">
    <header class="d-flex justify-content-center py-3">
      <ul class="nav nav-pills">
        <li class="nav-item">
          <a
            href="https://www.facebook.com/p/Departamento-de-Enfermer%C3%ADa-Universidad-Aut%C3%B3noma-de-Aguascalientes-100050921893106/"
            class="nav-link active"
            aria-current="page"
            >DEPARTAMENTO DE ENFERMERÍA</a
          >
        </li>
      </ul>
    </header>
  </div>

  <nav class="navbar sticky-top navbar-expand-md navbar-white site-navbar">
    <div class="container-fluid">
      <a class="navbar-brand ms-2" href="#">
        <img
          src="../assets/img/logo.png"
          alt="Logo"
          width="40"
          height="40"
          class="d-inline-block align-center"
        />
        <span class="web-color ms-2">PRÁCTICAS - SALUD LABORAL</span>
      </a>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#login-navbar-menu"
        aria-controls="login-navbar-menu"
        aria-expanded="false"
        aria-label="Abrir menú de navegación"
      >
        <i class="bi bi-list" aria-hidden="true"></i>
      </button>
      <div class="collapse navbar-collapse" id="login-navbar-menu">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item">
            <a class="nav-link" href="#iniciarsesion">
              <i class="bi bi-box-arrow-in-right me-2" aria-hidden="true"></i>
              Iniciar Sesión
            </a>
          </li>
        </ul>
      </div>
    </div>
  </nav>

  <div id="carouselExampleCaptions" class="carousel slide carousel-shadow">
    <div class="carousel-indicators">
      <button
        type="button"
        data-bs-target="#carouselExampleCaptions"
        data-bs-slide-to="0"
        class="active"
        aria-current="true"
        aria-label="Slide 1"
      >
        <i class="bi bi-circle-fill" aria-hidden="true"></i>
      </button>
      <button
        type="button"
        data-bs-target="#carouselExampleCaptions"
        data-bs-slide-to="1"
        aria-label="Slide 2"
      >
        <i class="bi bi-circle-fill" aria-hidden="true"></i>
      </button>
    </div>
    <div class="carousel-inner">
      <div class="carousel-item active">
        <img src="../assets/img/01C.webp" class="d-block w-100" alt="..." />
        <div class="carousel-caption">
          <h5 class="programacion">Prácticas de Enfermería</h5>
          <h5 class="intro">Salud Laboral</h5>
          <p class="carousel-02">
            La salud laboral es fundamental porque busca proteger el bienestar físico, mental y
            social de los trabajadores en su entorno laboral. Un ambiente de trabajo saludable no
            solo previene enfermedades y accidentes, sino que también mejora la calidad de vida, la
            productividad y el rendimiento de las personas.
          </p>
        </div>
      </div>
      <div class="carousel-item">
        <img src="../assets/img/02C.webp" class="d-block w-100" alt="..." />
        <div class="carousel-caption">
          <h5>Departamento</h5>
          <h5 class="programacion">de Enfermería</h5>
          <p class="carousel-02">
            El Departamento de Enfermería de la Universidad Autónoma de Aguascalientes es una unidad
            académica comprometida con la formación integral de profesionales altamente capacitados
            en el cuidado de la salud. A través de un enfoque científico, ético y humanista, prepara
            a sus estudiantes para enfrentar los retos del entorno clínico, comunitario y laboral.
          </p>
        </div>
      </div>
      <button
        class="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExampleCaptions"
        data-bs-slide="prev"
      >
        <i class="bi bi-chevron-left" aria-hidden="true"></i>
        <span class="visually-hidden">Previous</span>
      </button>
      <button
        class="carousel-control-next"
        type="button"
        data-bs-target="#carouselExampleCaptions"
        data-bs-slide="next"
      >
        <i class="bi bi-chevron-right" aria-hidden="true"></i>
        <span class="visually-hidden">Next</span>
      </button>
    </div>
  </div>

  <section id="iniciarsesion" class="login-section">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-12 col-md-8 col-lg-6">
          <div class="card login-card border-0 shadow-lg">
            <div class="card-body p-4 p-md-5">
              <div
                class="d-flex justify-content-center align-items-center gap-3 mb-4 login-brand-logos"
              >
                <img
                  src="../assets/img/uaa.png"
                  alt="Universidad Autónoma de Aguascalientes"
                  class="login-logo"
                />
                <img
                  src="../assets/img/uaa_enf.jpg"
                  alt="Departamento de Enfermería"
                  class="login-logo"
                />
              </div>

              <div class="text-center mb-4">
                <h1 class="fw-bold mb-2 login-title">Bienvenido</h1>
                <p class="text-secondary mb-0">Ingresa tus credenciales para continuar.</p>
              </div>

              <form @submit.prevent="login">
                <div class="mb-3">
                  <label for="usuario" class="form-label fw-semibold">Usuario</label>
                  <div class="input-group">
                    <span class="input-group-text bg-light" aria-hidden="true">
                      <i class="bi bi-person"></i>
                    </span>
                    <input
                      type="text"
                      id="usuario"
                      name="usuario"
                      class="form-control"
                      v-model="usuario"
                      required
                      minlength="1"
                      maxlength="20"
                      pattern="[0-9]+"
                      title="Solo se permiten números (máx. 20 caracteres)"
                      autocomplete="username"
                    />
                  </div>
                </div>

                <div class="mb-4">
                  <label for="codigo" class="form-label fw-semibold">Contraseña</label>
                  <div class="input-group">
                    <span class="input-group-text bg-light" aria-hidden="true">
                      <i class="bi bi-lock"></i>
                    </span>
                    <input
                      type="password"
                      id="codigo"
                      name="codigo"
                      class="form-control"
                      v-model="contrasena"
                      required
                      minlength="1"
                      maxlength="20"
                      pattern="[A-Za-z0-9]+"
                      title="Solo se permiten letras y números (máx. 20 caracteres)"
                      autocomplete="current-password"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  class="btn btn-primary w-100 py-2 rounded-pill shadow-sm login-submit"
                  :disabled="!isEnabled"
                >
                  <i class="bi bi-box-arrow-in-right me-2" aria-hidden="true"></i>Ingresar
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import api from '@/services/api'
import url from '@/services/apiUrls'
import { notify } from '@/services/notifications'

export default {
  name: 'App',
  data() {
    return {
      usuario: '',
      contrasena: '',
      isEnabled: true,
    }
  },
  methods: {
    async login() {
      if (!this.isEnabled) return

      if (!this.usuario || !this.contrasena) {
        notify('Por favor, llene todos los campos.', 'danger')
        return
      }

      this.isEnabled = false
      const Estudiante = {
        id_estudiante: this.usuario,
        contrasena: this.contrasena,
      }

      try {
        const res = await api.apiRequest('post', url.login, Estudiante)

        if (res?.rol === 'user' || res?.rol === 'admin') {
          localStorage.setItem('userSession', JSON.stringify(res))
          notify('Inicio de sesión correcto.')
          this.$router.push({ name: res.rol === 'user' ? 'inicioalumno' : 'inicioadmin' })
          return
        }
        notify('El usuario o la contraseña no son válidos.', 'danger')
      } catch (error) {
        notify(error.message || 'No fue posible iniciar sesión.', 'danger')
      } finally {
        this.isEnabled = true
      }
    },
  },
}
</script>

<style scoped>
:global(html) {
  scroll-behavior: smooth;
}

#iniciarsesion.login-section {
  width: 100%;
  min-height: 100vh;
  height: auto;
  padding: 4rem 0;
  scroll-margin-top: 5rem;
  background:
    radial-gradient(ellipse at 12% 15%, rgba(13, 110, 253, 0.08), transparent 35%),
    linear-gradient(180deg, #f8fbff 0%, #eef4fb 100%);
}

.login-section > .container {
  padding: 0 12px;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
}

.login-card {
  overflow: hidden;
  border-radius: 1.25rem;
  background-color: rgba(255, 255, 255, 0.97);
}

.login-brand-logos {
  min-height: 6rem;
}

.login-logo {
  width: auto;
  max-width: 44%;
  max-height: 6rem;
  object-fit: contain;
}

.login-eyebrow {
  color: #52749b;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
}

.login-title {
  color: #183b63;
}

.input-group-text {
  min-width: 2.9rem;
  justify-content: center;
  color: #52749b;
  border-color: #dee5ed;
}

.input-group .form-control {
  min-height: 2.9rem;
  border-color: #dee5ed;
}

.input-group .form-control:focus {
  border-color: #86b7fe;
  box-shadow: 0 0 0 0.2rem rgba(13, 110, 253, 0.15);
}

.login-submit {
  font-weight: 600;
}

.carousel-indicators [data-bs-target] {
  display: grid;
  width: 1.5rem;
  height: 1.5rem;
  place-items: center;
  border: 0;
  background: transparent;
  color: #fff;
  text-indent: 0;
}

.carousel-indicators [data-bs-target] i {
  font-size: 0.55rem;
}

.carousel-control-prev,
.carousel-control-next {
  width: 3rem;
  background: transparent;
  color: #fff;
  font-size: 1.75rem;
}

.carousel-control-prev {
  left: 0 !important;
}

.carousel-control-next {
  right: 0;
}

.carousel-caption h5 {
  margin-bottom: 0.35rem;
  color: #233f5b;
  font-size: 25px !important;
  font-weight: 700 !important;
  line-height: 1.2;
  text-shadow: none;
}

.carousel-caption p {
  margin-top: 0.75rem;
  color: #334155;
  font-size: 18px !important;
  font-weight: 500 !important;
  line-height: 1.5;
  text-align: left !important;
}

@media (prefers-reduced-motion: reduce) {
  :global(html) {
    scroll-behavior: auto;
  }
}

@media (max-width: 767.98px) {
  .carousel-caption {
    position: static;
    inset: auto;
    width: 100%;
    padding: 1.25rem 1.25rem 3rem;
    transform: none;
    background: #f8fbff;
    color: #233f5b;
    text-align: left !important;
  }

  .carousel-caption h5 {
    font-size: 21px !important;
  }

  .carousel-caption p {
    margin-top: 0.65rem;
    font-size: 16px !important;
  }

  .carousel-indicators [data-bs-target] {
    color: #162b61;
  }

  .carousel-control-prev,
  .carousel-control-next {
    top: 0;
    bottom: auto;
    height: 44.5vw;
    color: #162b61;
  }
}

@media (max-width: 575.98px) {
  #iniciarsesion.login-section {
    padding: 2.5rem 0;
  }

  .login-brand-logos {
    min-height: 5rem;
  }

  .login-logo {
    max-height: 5rem;
  }
}
</style>
