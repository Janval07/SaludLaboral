import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import axios from 'axios'
// import VueAxios from 'vue-axios'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap'
import 'bootstrap-icons/font/bootstrap-icons.css'
import './assets/design-system.css'

const lastButtonClicks = new WeakMap()

document.addEventListener(
  'click',
  (event) => {
    const target = event.target
    if (!(target instanceof Element)) return

    const button = target.closest('button')
    if (!button) return

    const previousClick = lastButtonClicks.get(button)
    if (
      event.detail > 1 ||
      (previousClick !== undefined && event.timeStamp - previousClick < 500)
    ) {
      event.preventDefault()
      event.stopImmediatePropagation()
      return
    }

    lastButtonClicks.set(button, event.timeStamp)
  },
  true,
)

const app = createApp(App)

app.use(createPinia())
app.use(router)
// app.use(axios)
app.config.globalProperties.$axios = axios
app.mount('#app')
