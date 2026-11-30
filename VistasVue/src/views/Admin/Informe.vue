<template>
  <nav class="navbar sticky-top navbar-expand-sm bg-white shadow-sm informe-navbar">
    <div class="container-fluid">
      <a class="navbar-brand ms-2" href="#">
        <i class="bi bi-file-earmark-bar-graph me-2" aria-hidden="true"></i>
        SOLICITA INFORME
      </a>
    </div>
  </nav>

  <main class="informe-page">
    <div class="informe-container">
      <router-link to="/InicioAdmin" class="btn btn-outline-secondary rounded-pill mb-4">
        <i class="bi bi-arrow-left me-2" aria-hidden="true"></i>
        Regresar
      </router-link>

      <section class="card shadow-sm border-0 rounded-4 options-panel">
        <div class="card-body p-3 p-md-4 p-lg-5">
          <header class="text-center mb-4">
            <h1 class="page-title mb-2">Opciones de informe</h1>
            <p class="page-subtitle mb-0">Selecciona la información que deseas consultar.</p>
          </header>

          <div class="row g-4 text-center mt-4 justify-content-center">
            <div class="col-12 col-md-4">
              <div class="card shadow-sm border-0 rounded-4 h-100 card-hover">
                <div class="card-body d-flex flex-column align-items-center p-4">
                  <i class="bi bi-people-fill display-4 mb-3 text-primary" aria-hidden="true"></i>
                  <h2 class="card-title fs-5">Trabajadores y diagnóstico</h2>
                  <button
                    type="button"
                    class="btn btn-primary w-100 rounded-pill mt-3 fw-bold"
                    @click="$router.push('/resultado')"
                  >
                    <i class="bi bi-box-arrow-in-right me-2" aria-hidden="true"></i>
                    Ingresar
                  </button>
                </div>
              </div>
            </div>

            <div class="col-12 col-md-4">
              <div class="card shadow-sm border-0 rounded-4 h-100 card-hover">
                <div class="card-body d-flex flex-column align-items-center p-4">
                  <i
                    class="bi bi-person-lines-fill display-4 mb-3 text-success"
                    aria-hidden="true"
                  ></i>
                  <h2 class="card-title fs-5">Info. de trabajadores</h2>
                  <button
                    type="button"
                    class="btn btn-primary w-100 rounded-pill mt-3 fw-bold"
                    @click="mensaje"
                  >
                    <i class="bi bi-box-arrow-in-right me-2" aria-hidden="true"></i>
                    Ingresar
                  </button>
                </div>
              </div>
            </div>

            <div class="col-12 col-md-4">
              <div class="card shadow-sm border-0 rounded-4 h-100 card-hover">
                <div class="card-body d-flex flex-column align-items-center p-4">
                  <i
                    class="bi bi-ui-checks-grid display-4 mb-3 text-warning"
                    aria-hidden="true"
                  ></i>
                  <h2 class="card-title fs-5">Estructura del formulario</h2>
                  <button
                    type="button"
                    class="btn btn-primary w-100 rounded-pill mt-3 fw-bold"
                    @click="mensaje"
                  >
                    <i class="bi bi-box-arrow-in-right me-2" aria-hidden="true"></i>
                    Ingresar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </main>
</template>

<script>
export default {
  methods: {
    mensaje() {
      alert('Disponible para el siguiente semestre!')
    },
  },
}
</script>

<style scoped>
.informe-navbar .navbar-brand {
  color: #233f5b !important;
  font-size: 1.15rem;
  font-weight: 700;
}

.informe-navbar .navbar-brand:hover {
  transform: none;
}

.informe-page {
  min-height: calc(100vh - 56px);
  padding: 2rem 1rem 3rem;
}

.informe-container {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
}

.page-title {
  color: #233f5b;
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 700;
}

.page-subtitle {
  color: #64748b;
  text-align: center;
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
  .informe-page {
    padding: 1.5rem 1rem 2rem;
  }
}
</style>
