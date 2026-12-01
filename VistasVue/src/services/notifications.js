import { reactive } from 'vue'

let nextNotificationId = 0

export const notifications = reactive([])

export function notify(message, type = 'success') {
  const notification = {
    id: ++nextNotificationId,
    message,
    type,
  }

  notifications.push(notification)
  return notification.id
}

export function dismissNotification(id) {
  const index = notifications.findIndex((notification) => notification.id === id)
  if (index !== -1) notifications.splice(index, 1)
}
