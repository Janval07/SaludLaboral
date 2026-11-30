<template>
  <nav class="navbar sticky-top navbar-expand-sm">
    <div class="container-fluid">
      <a class="navbar-brand ms-2" href="#">
        <span class="web-color ms-2">ALUMNO</span>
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
              <i class="bi bi-book me-1" aria-hidden="true"></i>
              Guía de Evaluación
            </router-link>
          </li>

          <li class="nav-item">
            <router-link to="/ayuda" target="mainFrame" class="nav-link">
              <i class="bi bi-question-circle me-1" aria-hidden="true"></i>
              Ayuda
            </router-link>
          </li>

          <li class="nav-item">
            <a class="nav-link" href="#" @click.prevent="Logout" target="_top">
              <i class="bi bi-box-arrow-right me-1" aria-hidden="true"></i>
              Salir
            </a>
          </li>
        </ul>
      </div>
    </div>
  </nav>

  <div class="container my-4">
    <div class="card shadow-sm border-0 rounded-4 p-4 p-md-5 mx-auto" style="max-width: 1000px">
      <h2 class="eyebrow mb-2">Panel del Alumno</h2>

      <div class="bg-light rounded-3 p-4 mb-5">
        <h3 class="dashboard-title text-center mb-3">DECLARACIÓN DE CONSENTIMIENTO INFORMADO</h3>
        <div class="texto mt-3">
          <p>
            Se le informa con claridad y veracidad que se respetará la confiabilidad e intimidad de
            la información suministrada, lo mismo que su seguridad física y psicológica con respecto
            al proyecto académico, que los estudiantes de la Licenciatura en enfermería de la UAA,
            le invitan a participar de manera libre y voluntaria como colaborador, contribuyendo a
            este procedimiento de forma activa.
          </p>
        </div>
      </div>

      <div class="row justify-content-center text-center">
        <div class="col-12 col-md-5">
          <div class="card shadow-sm border-0 rounded-4 h-100 card-hover">
            <div class="card-body d-flex flex-column align-items-center p-4">
              <i class="bi bi-clipboard-check display-4 mb-3 text-primary" aria-hidden="true"></i>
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
      </div>
    </div>
  </div>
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
.container {
  padding: 0 0.75rem;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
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
  padding: 0;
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
</style>
