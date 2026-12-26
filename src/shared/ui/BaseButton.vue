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
  letter-spacing: 0.02em;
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
  opacity: 0.42;
  cursor: not-allowed;
  box-shadow: none;
}

.base-button.is-loading {
  cursor: wait;
}

.variant-primary {
  min-height: 44px;
  padding: 0 24px;
  background: var(--color-green);
  color: #ffffff;
  font-weight: 600;
  box-shadow: var(--shadow-primary);
}

.variant-primary:hover:not(:disabled) {
  background: var(--color-green-hover);
  box-shadow: var(--shadow-primary-hover);
}

.variant-secondary {
  border-color: var(--color-green-border);
  background: var(--color-green-soft);
  color: var(--color-green-text);
  font-weight: 600;
}

.variant-secondary:hover:not(:disabled) {
  background: var(--color-green-soft-hover);
  border-color: var(--color-green);
}

.variant-danger {
  border-color: var(--color-danger-border);
  background: var(--color-surface);
  color: var(--color-danger);
  font-weight: 500;
}

.variant-danger:hover:not(:disabled) {
  background: var(--color-danger-soft);
  border-color: var(--color-danger);
}
</style>
