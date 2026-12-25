<script setup lang="ts">
withDefaults(
  defineProps<{
    muted?: boolean
  }>(),
  {
    muted: false,
  },
)
</script>

<template>
  <section class="section-card" :class="{ muted }">
    <slot />
  </section>
</template>

<style scoped>
.section-card {
  padding: 26px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.section-card.muted {
  background: linear-gradient(155deg, #f8fbff 0%, #f1fdf8 100%);
  border-color: #cfe4dc;
}

@media (max-width: 600px) {
  .section-card {
    padding: 20px;
  }
}
</style>
