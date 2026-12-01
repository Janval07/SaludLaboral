<template>
  <div class="toast-container position-fixed top-0 start-50 translate-middle-x p-3">
    <div
      v-for="notification in notifications"
      :key="notification.id"
      class="toast show mb-2 border-0 shadow"
      :class="`text-bg-${notification.type}`"
      :role="notification.type === 'danger' ? 'alert' : 'status'"
      :aria-live="notification.type === 'danger' ? 'assertive' : 'polite'"
      aria-atomic="true"
    >
      <div class="d-flex align-items-center">
        <div class="toast-body text-center flex-grow-1">{{ notification.message }}</div>
        <button
          type="button"
          class="btn btn-sm btn-outline-light me-2 p-2 toast-dismiss"
          aria-label="Cerrar notificación"
          @click="dismissNotification(notification.id)"
        >
          <i class="bi bi-x-lg" aria-hidden="true"></i>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { dismissNotification, notifications } from '@/services/notifications'

export default {
  name: 'ToastNotifications',
  data() {
    return {
      notifications,
      timers: new Map(),
    }
  },
  watch: {
    notifications: {
      deep: true,
      handler(items) {
        items.forEach((notification) => {
          if (this.timers.has(notification.id)) return

          const timer = window.setTimeout(() => {
            dismissNotification(notification.id)
            this.timers.delete(notification.id)
          }, 4500)
          this.timers.set(notification.id, timer)
        })
      },
    },
  },
  beforeUnmount() {
    this.timers.forEach((timer) => window.clearTimeout(timer))
    this.timers.clear()
  },
  methods: {
    dismissNotification,
  },
}
</script>
