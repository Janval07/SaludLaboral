<script setup>
import { computed } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'
import ToastNotifications from '@/components/ToastNotifications.vue'

const route = useRoute()
const usesUnifiedDesign = computed(
  () => !['noautorizado', 'formulario', 'formulario2'].includes(route.name),
)
</script>
<template>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <div
    :class="{ 'unified-ui': usesUnifiedDesign }"
    :style="usesUnifiedDesign ? undefined : { display: 'contents' }"
  >
    <RouterView />
    <ToastNotifications />
  </div>
</template>

<style scoped></style>
