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
  padding: 9px 14px;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  font: inherit;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color 0.16s ease,
    border-color 0.16s ease,
    box-shadow 0.16s ease,
    transform 0.12s ease,
    opacity 0.16s ease;
}

.base-button:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px rgb(37 99 235 / 22%);
}

.base-button:active:not(:disabled) {
  transform: translateY(1px);
}

.base-button:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.base-button.is-loading {
  cursor: wait;
}

.variant-primary {
  min-height: 48px;
  padding: 0 24px;
  background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
  color: #ffffff;
  font-weight: 600;
  letter-spacing: 0.01em;
  box-shadow: var(--shadow-primary);
}

.variant-primary:hover:not(:disabled) {
  background: linear-gradient(135deg, #1d4ed8 0%, #1e40af 100%);
  box-shadow: var(--shadow-primary-hover);
  transform: translateY(-1px);
}

.variant-secondary {
  border-color: var(--color-primary-border);
  background: var(--color-primary-soft);
  color: var(--color-primary-text);
}

.variant-secondary:hover:not(:disabled) {
  background: var(--color-primary-soft-hover);
  border-color: #93c5fd;
}

.variant-danger {
  border-color: var(--color-danger-border);
  background: var(--color-surface);
  color: var(--color-danger);
}

.variant-danger:hover:not(:disabled) {
  background: var(--color-danger-soft);
  border-color: #fca5a5;
}
</style>
