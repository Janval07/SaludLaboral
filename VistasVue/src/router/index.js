import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/views/Login.vue'

import InicioAdmin from '@/views/Admin/InicioAdmin.vue'
import guia from '@/views/Admin/guia.vue'
import formulario from '@/views/Admin/formulario.vue'
import formulario2 from '@/views/Admin/formulario2.vue'
import ayuda from '@/views/Admin/ayuda.vue'
import AdminUser from '@/views/Admin/AdminUser.vue'
import Informe from '@/views/Admin/Informe.vue'
import GestionUser from '@/views/Admin/GestionUser.vue'
import InicioAlumno from '@/views/User/InicioAlumno.vue'
import resultado from '@/views/Admin/resultado.vue'
import NoAutorizado from '@/views/Admin/NoAutorizado.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: Login,
      meta: { requiresAuth: false, requiredRole: 'all' },
    },
    {
      path: '/noautorizado',
      name: 'noautorizado',
      component: NoAutorizado,
      meta: { requiresAuth: true, requiredRole: 'all' },
    },
    {
      path: '/resultado',
      name: 'resultado',
      component: resultado,
      meta: { requiresAuth: true, requiredRole: 'all' },
    },
    {
      path: '/inicioadmin',
      name: 'inicioadmin',
      component: InicioAdmin,
      meta: { requiresAuth: true, requiredRole: 'admin' },
    },
    {
      path: '/guia',
      name: 'guia',
      component: guia,
      meta: { requiresAuth: true, requiredRole: 'all' },
    },
    {
      path: '/formulario',
      name: 'formulario',
      component: formulario,
      meta: { requiresAuth: true, requiredRole: 'all' },
    },
    {
      path: '/formulario2',
      name: 'formulario2',
      component: formulario2,
      meta: { requiresAuth: true, requiredRole: 'all' },
    },
    {
      path: '/ayuda',
      name: 'ayuda',
      component: ayuda,
      meta: { requiresAuth: true, requiredRole: 'all' },
    },
    {
      path: '/adminuser',
      name: 'adminuser',
      component: AdminUser,
      meta: { requiresAuth: true, requiredRole: 'admin' },
    },
    {
      path: '/informe',
      name: 'informe',
      component: Informe,
      meta: { requiresAuth: true, requiredRole: 'admin' },
    },
    {
      path: '/gestionuser',
      name: 'gestionuser',
      component: GestionUser,
      meta: { requiresAuth: true, requiredRole: 'admin' },
    },
    {
      path: '/inicioalumno',
      name: 'inicioalumno',
      component: InicioAlumno,
      meta: { requiresAuth: true, requiredRole: 'user' },
    },
  ],
})

router.beforeEach((to, from, next) => {
  const storedSession = localStorage.getItem('userSession')
  const isAuthenticated = storedSession ? JSON.parse(storedSession) : null
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth)
  const requiredRole = to.meta.requiredRole

  if (to.name === 'login') {
    if (isAuthenticated?.rol === 'user') return next({ name: 'inicioalumno' })
    if (isAuthenticated?.rol === 'admin') return next({ name: 'inicioadmin' })
    if (isAuthenticated) return next({ name: 'noautorizado' })
    return next()
  }

  if (requiresAuth && !isAuthenticated) return next({ name: 'login' })
  if (!requiresAuth || requiredRole === 'all' || isAuthenticated?.rol === requiredRole) {
    return next()
  }

  return next({ name: 'noautorizado' })
})

export default router
