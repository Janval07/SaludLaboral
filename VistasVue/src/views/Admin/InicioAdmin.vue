<template>
  <nav class="navbar sticky-top navbar-expand-sm">
    <div class="container-fluid">
      <a class="navbar-brand ms-2" href="#">
        <span class="web-color ms-2">ADMINISTRADOR</span>
      </a>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mynavbar"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="mynavbar">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item">
            <router-link to="/guia" target="mainFrame" class="nav-link">
              <i class="bi bi-book me-2" aria-hidden="true"></i>
              Guía de Evaluación
            </router-link>
          </li>

          <li class="nav-item">
            <router-link to="/ayuda" target="mainFrame" class="nav-link">
              <i class="bi bi-question-circle me-2" aria-hidden="true"></i>
              Ayuda
            </router-link>
          </li>

          <li class="nav-item">
            <a class="nav-link" href="#" @click.prevent="Logout" target="_top">
              <i class="bi bi-box-arrow-right me-2" aria-hidden="true"></i>
              Salir
            </a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
  <section id="pantalla">
    <div class="contenedor">
      <div class="text-center mb-5">
        <p class="eyebrow mb-2">Panel de administración</p>
        <h2 class="dashboard-title">DECLARACIÓN DE CONSENTIMIENTO INFORMADO</h2>
        <div class="texto mt-3 p-3 p-md-4 bg-light rounded-3">
          <p>
            Se le informa con claridad y veracidad que se respetará la confiabilidad e intimidad de
            la información suministrada, lo mismo que su seguridad física y psicológica con respecto
            al proyecto académico, que los estudiantes de la Licenciatura en enfermería de la UAA,
            le invitan a participar de manera libre y voluntaria como colaborador, contribuyendo a
            este procedimiento de forma activa.
          </p>
        </div>
      </div>

      <div class="row g-4 text-center">
        <div class="col-12 col-md-4">
          <div class="card shadow-sm border-0 rounded-4 h-100 card-hover">
            <div class="card-body d-flex flex-column align-items-center p-4">
              <i class="bi bi-file-earmark-text display-4 mb-3 text-primary" aria-hidden="true"></i>
              <h5 class="card-title">Realizar entrevista</h5>
              <router-link
                to="/formulario"
                target="mainFrame"
                class="btn btn-primary w-100 rounded-pill mt-3 fw-bold"
              >
                <i class="bi bi-file-earmark-text me-2" aria-hidden="true"></i>
                Formulario
              </router-link>
            </div>
          </div>
        </div>

        <div class="col-12 col-md-4">
          <div class="card shadow-sm border-0 rounded-4 h-100 card-hover">
            <div class="card-body d-flex flex-column align-items-center p-4">
              <i class="bi bi-people display-4 mb-3 text-success" aria-hidden="true"></i>
              <h5 class="card-title">Administrar usuarios</h5>
              <router-link
                to="/AdminUser"
                target="mainFrame"
                class="btn btn-primary w-100 rounded-pill mt-3 fw-bold"
              >
                <i class="bi bi-people me-2" aria-hidden="true"></i>
                Usuarios
              </router-link>
            </div>
          </div>
        </div>

        <div class="col-12 col-md-4">
          <div class="card shadow-sm border-0 rounded-4 h-100 card-hover">
            <div class="card-body d-flex flex-column align-items-center p-4">
              <i class="bi bi-journal-text display-4 mb-3 text-warning" aria-hidden="true"></i>
              <h5 class="card-title">Solicitar informe</h5>
              <router-link
                to="/informe"
                target="mainFrame"
                class="btn btn-primary w-100 rounded-pill mt-3 fw-bold"
                >
                <i class="bi bi-journal-text me-2" aria-hidden="true"></i>
                Informe
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {}
  },
  methods: {
    async Logout() {
      localStorage.removeItem('userSession')
      this.$router.push({ name: 'login' })
    },
  },
}
</script>

<style scoped>
#pantalla {
  display: block;
  height: auto;
  min-height: calc(100vh - 56px);
  padding: 3rem 1rem;
}

.contenedor {
  width: 100%;
  max-width: 1000px;
  margin: 0 auto;
  padding: 0;
}

.navbar .nav-link {
  border-radius: 0.5rem;
  padding: 0.55rem 0.8rem;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;
}

.navbar .nav-link:hover,
.navbar .nav-link:focus-visible {
  color: #fff !important;
  background-color: rgba(255, 255, 255, 0.16);
  transform: none;
}

.eyebrow {
  color: #364983;
  font-size: 25pt;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-align: center;
}

.dashboard-title {
  color: #233f5b;
  font-size: 18pt;
  font-weight: 700;
}

.texto {
  max-width: 800px;
  margin: 0 auto;
  text-align: justify;
}

.texto p {
  font-size: 14pt;
  margin: 0;
}

.card-hover {
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.card-hover:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1) !important;
}

.card-title {
  color: #233f5b;
  font-weight: 700;
}

@media (max-width: 767.98px) {
  #pantalla {
    padding: 2rem 1rem;
  }
}
</style>
