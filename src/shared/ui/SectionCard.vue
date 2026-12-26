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
  padding: 22px 24px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.section-card.muted {
  background: var(--color-accent-soft);
  border-color: var(--color-accent-border);
}

@media (max-width: 600px) {
  .section-card {
    padding: 18px;
  }
}
</style>
