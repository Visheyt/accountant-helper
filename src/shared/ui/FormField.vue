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
  gap: 7px;
}

.form-field.full-width {
  grid-column: 1 / -1;
}

.field-label {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--color-text);
  letter-spacing: 0.005em;
}

.form-field :deep(input) {
  box-sizing: border-box;
  width: 100%;
  min-height: 44px;
  padding: 10px 13px;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-sm);
  background: var(--color-input-bg);
  color: var(--color-text-strong);
  font: inherit;
  outline: none;
  transition:
    border-color 0.16s ease,
    background-color 0.16s ease,
    box-shadow 0.16s ease;
}

.form-field :deep(input::placeholder) {
  color: var(--color-placeholder);
}

.form-field :deep(input:hover:not(:focus)) {
  border-color: #94a3b8;
}

.form-field :deep(input:focus) {
  background: var(--color-surface);
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgb(37 99 235 / 14%);
}

@media (max-width: 600px) {
  .form-field.full-width {
    grid-column: auto;
  }
}
</style>
