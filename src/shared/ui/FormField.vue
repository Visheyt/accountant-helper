<script setup lang="ts">
withDefaults(
  defineProps<{
    label: string
    fullWidth?: boolean
  }>(),
  {
    fullWidth: false,
  },
)
</script>

<template>
  <label class="form-field" :class="{ 'full-width': fullWidth }">
    <span class="field-label">{{ label }}</span>
    <slot />
  </label>
</template>

<style scoped>
.form-field {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 6px;
}

.form-field.full-width {
  grid-column: 1 / -1;
}

.field-label {
  font-size: 12.5px;
  font-weight: 500;
  color: var(--color-text-muted);
  letter-spacing: 0.01em;
}

.form-field :deep(input) {
  box-sizing: border-box;
  width: 100%;
  min-height: 42px;
  padding: 9px 12px;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-sm);
  background: var(--color-input-bg);
  color: var(--color-text-strong);
  font: inherit;
  outline: none;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;
}

.form-field :deep(input::placeholder) {
  color: var(--color-placeholder);
}

.form-field :deep(input:hover:not(:focus)) {
  border-color: rgb(0 0 0 / 20%);
}

.form-field :deep(input:focus) {
  background: var(--color-surface);
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgb(0 113 227 / 14%);
}

@media (max-width: 600px) {
  .form-field.full-width {
    grid-column: auto;
  }
}
</style>
