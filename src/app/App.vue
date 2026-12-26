<script setup lang="ts">
import { RouterView } from 'vue-router'
import { AppHeader } from '@/widgets/app-header'
</script>

<template>
  <div class="app-shell">
    <AppHeader />
    <RouterView />
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
}
</style>
