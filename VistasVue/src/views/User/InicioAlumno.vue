<template>
  <SiteNavbar title="ALUMNO" icon="bi-person" />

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
import SiteNavbar from '@/components/SiteNavbar.vue'

export default {
  name: 'InicioAlumno',
  components: { SiteNavbar },
}
</script>

<style scoped>
.container {
  padding: 0 0.75rem;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
}

.container .eyebrow {
  color: #364983;
  font-size: 22px !important;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-align: center;
}

.container .dashboard-title {
  color: #233f5b;
  font-size: 22px !important;
  font-weight: 700;
}

.texto {
  max-width: 800px;
  margin: 0 auto;
  padding: 0;
  text-align: justify;
}

.texto p {
  font-size: 20px !important;
  line-height: 1.6;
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
  font-size: 18px !important;
}

.container .btn {
  font-size: 16px !important;
}
</style>
