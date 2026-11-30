<template>
  <nav class="navbar sticky-top navbar-expand-sm bg-white shadow-sm admin-user-navbar">
    <div class="container-fluid">
      <a class="navbar-brand ms-2" href="#">
        <span class="web-color">
          <i class="bi bi-person-gear me-2" aria-hidden="true"></i>
          ADMINISTRAR USUARIO
        </span>
      </a>
    </div>
  </nav>

  <main class="admin-user-page">
    <div class="admin-user-container">
      <router-link
        to="/InicioAdmin"
        class="btn btn-outline-secondary rounded-pill mb-4"
      >
        <i class="bi bi-arrow-left me-2" aria-hidden="true"></i>
        Regresar
      </router-link>

      <section class="card shadow-sm border-0 rounded-4 options-panel">
        <div class="card-body p-3 p-md-4 p-lg-5">
          <header class="text-center mb-4">
            <h1 class="page-title mb-2">Gestión de usuarios</h1>
            <p class="page-subtitle mb-0">Elige una acción para administrar los registros.</p>
          </header>

          <div class="row g-4 text-center mt-4">
            <div class="col-12 col-md-6 col-lg-3">
              <div class="card shadow-sm border-0 rounded-4 h-100 card-hover">
                <div class="card-body d-flex flex-column align-items-center p-4">
                  <i
                    class="bi bi-table display-4 mb-3 text-primary"
                    aria-hidden="true"
                  ></i>
                  <h2 class="card-title fs-5">Gestionar usuarios</h2>
                  <router-link
                    to="/GestionUser"
                    class="btn btn-primary w-100 rounded-pill mt-3 fw-bold"
                  >
                    <i class="bi bi-people me-2" aria-hidden="true"></i>
                    Ver estudiantes
                  </router-link>
                </div>
              </div>
            </div>

            <div class="col-12 col-md-6 col-lg-3">
              <div class="card shadow-sm border-0 rounded-4 h-100 card-hover">
                <div class="card-body d-flex flex-column align-items-center p-4">
                  <i
                    class="bi bi-person-plus display-4 mb-3 text-success"
                    aria-hidden="true"
                  ></i>
                  <h2 class="card-title fs-5">Agregar alumno</h2>
                  <router-link
                    to="/AgregarUser"
                    target="mainFrame"
                    class="btn btn-primary w-100 rounded-pill mt-3 fw-bold"
                  >
                    <i class="bi bi-plus-circle me-2" aria-hidden="true"></i>
                    Alta
                  </router-link>
                </div>
              </div>
            </div>

            <div class="col-12 col-md-6 col-lg-3">
              <div class="card shadow-sm border-0 rounded-4 h-100 card-hover">
                <div class="card-body d-flex flex-column align-items-center p-4">
                  <i
                    class="bi bi-person-dash display-4 mb-3 text-danger"
                    aria-hidden="true"
                  ></i>
                  <h2 class="card-title fs-5">Eliminar alumno</h2>
                  <router-link
                    to="/EliminarUser"
                    target="mainFrame"
                    class="btn btn-primary w-100 rounded-pill mt-3 fw-bold"
                  >
                    <i class="bi bi-trash me-2" aria-hidden="true"></i>
                    Baja
                  </router-link>
                </div>
              </div>
            </div>

            <div class="col-12 col-md-6 col-lg-3">
              <div class="card shadow-sm border-0 rounded-4 h-100 card-hover">
                <div class="card-body d-flex flex-column align-items-center p-4">
                  <i
                    class="bi bi-pencil-square display-4 mb-3 text-warning"
                    aria-hidden="true"
                  ></i>
                  <h2 class="card-title fs-5">Modificar alumno</h2>
                  <router-link
                    to="/ModificarUser"
                    target="mainFrame"
                    class="btn btn-primary w-100 rounded-pill mt-3 fw-bold"
                  >
                    <i class="bi bi-pencil me-2" aria-hidden="true"></i>
                    Cambio
                  </router-link>
                </div>
              </div>
            </div>

            <div class="col-12 col-md-6 col-lg-3">
              <div class="card shadow-sm border-0 rounded-4 h-100 card-hover">
                <div class="card-body d-flex flex-column align-items-center p-4">
                  <i
                    class="bi bi-search display-4 mb-3 text-primary"
                    aria-hidden="true"
                  ></i>
                  <h2 class="card-title fs-5">Consultar alumno</h2>
                  <router-link
                    to="/ConsultaUser"
                    target="mainFrame"
                    class="btn btn-primary w-100 rounded-pill mt-3 fw-bold"
                  >
                    <i class="bi bi-search me-2" aria-hidden="true"></i>
                    Consulta
                  </router-link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </main>
</template>

<style scoped>
.admin-user-navbar .navbar-brand {
  color: #233f5b !important;
  font-size: 1.15rem;
  font-weight: 700;
}

.admin-user-navbar .navbar-brand:hover {
  transform: none;
}

.admin-user-page {
  min-height: calc(100vh - 56px);
  padding: 2rem 1rem 3rem;
}

.admin-user-container {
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
  transition: transform 0.3s ease, box-shadow 0.3s ease;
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
  .admin-user-page {
    padding: 1.5rem 1rem 2rem;
  }
}
</style>
