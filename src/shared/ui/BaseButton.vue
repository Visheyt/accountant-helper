<script setup lang="ts">
export type ButtonVariant = 'primary' | 'secondary' | 'danger'

withDefaults(
  defineProps<{
    variant?: ButtonVariant
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
    loading?: boolean
  }>(),
  {
    variant: 'secondary',
    type: 'button',
    disabled: false,
    loading: false,
  },
)
</script>

<template>
  <button
    class="base-button"
    :class="[`variant-${variant}`, { 'is-loading': loading }]"
    :type="type"
    :disabled="disabled || loading"
  >
    <slot />
  </button>
</template>

<style scoped>
.base-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 8px 16px;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  font: inherit;
  font-size: 13.5px;
  font-weight: 500;
  letter-spacing: 0.015em;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease,
    box-shadow 0.15s ease,
    opacity 0.15s ease;
}

.base-button:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.base-button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  box-shadow: none;
}

.base-button.is-loading {
  cursor: wait;
}

.variant-primary {
  min-height: 44px;
  padding: 0 24px;
  background: var(--color-primary);
  color: #ffffff;
  font-weight: 500;
  box-shadow: var(--shadow-primary);
}

.variant-primary:hover:not(:disabled) {
  background: var(--color-primary-hover);
  box-shadow: var(--shadow-primary-hover);
}

.variant-secondary {
  border-color: var(--color-border-strong);
  background: var(--color-surface);
  color: var(--color-text-strong);
}

.variant-secondary:hover:not(:disabled) {
  background: var(--color-surface-muted);
  border-color: #9e9e9e;
}

.variant-danger {
  border-color: var(--color-danger-border);
  background: var(--color-surface);
  color: var(--color-danger);
}

.variant-danger:hover:not(:disabled) {
  background: var(--color-danger-soft);
  border-color: #d4b8b8;
}
</style>
