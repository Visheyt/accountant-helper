<script setup lang="ts">
import type { CalculatedProduct, ProductItem } from '@/entities/contract'
import { formatMoney } from '@/shared'

const product = defineModel<ProductItem>({ required: true })

defineProps<{
  index: number
  calculated?: CalculatedProduct
  canRemove: boolean
}>()

const emit = defineEmits<{
  remove: [id: number]
}>()
</script>

<template>
  <article class="product-card">
    <div class="top-row">
      <span class="index-badge">№{{ index + 1 }}</span>

      <input
        v-model.trim="product.name"
        class="compact-input name-input"
        type="text"
        aria-label="Наименование товара"
        placeholder="Наименование товара (напр., Феррохром ФХ850А)"
        required
      />

      <button
        v-if="canRemove"
        class="remove-icon-btn"
        type="button"
        title="Удалить позицию"
        aria-label="Удалить позицию"
        @click="emit('remove', product.id)"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      </button>
    </div>

    <div class="params-grid">
      <label class="compact-field">
        <span>Ед. изм.</span>
        <input
          v-model.trim="product.unit"
          class="compact-input"
          type="text"
          placeholder="тн"
          required
        />
      </label>

      <label class="compact-field">
        <span>Кол-во</span>
        <input
          v-model.number="product.quantity"
          class="compact-input tabular-nums"
          type="number"
          min="0.001"
          step="any"
          placeholder="1"
          required
        />
      </label>

      <label class="compact-field">
        <span>Цена без НДС (за ед.)</span>
        <input
          v-model.number="product.amountWithoutVat"
          class="compact-input tabular-nums"
          type="number"
          min="0.01"
          step="0.01"
          placeholder="43 400 000"
          required
        />
      </label>

      <label class="compact-field">
        <span>НДС, %</span>
        <input
          v-model.number="product.vatRate"
          class="compact-input tabular-nums"
          type="number"
          min="0"
          max="100"
          step="0.01"
          required
        />
      </label>
    </div>

    <div class="calc-strip">
      <span class="calc-part">
        Без НДС: <strong class="tabular-nums">{{ formatMoney(calculated?.netAmount ?? 0) }}</strong>
      </span>
      <span class="dot" aria-hidden="true">·</span>
      <span class="calc-part">
        НДС: <strong class="tabular-nums">{{ formatMoney(calculated?.vatAmount ?? 0) }}</strong>
      </span>
      <span class="calc-total">
        Итого: <strong class="tabular-nums">{{ formatMoney(calculated?.grossAmount ?? 0) }} сум</strong>
      </span>
    </div>
  </article>
</template>

<style scoped>
.product-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 13px 14px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-card);
  background: var(--color-surface-subtle);
  transition:
    border-color 0.16s ease,
    background-color 0.16s ease;
}

.product-card:hover {
  border-color: var(--color-border-hover);
  background: #fafafa;
}

.top-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.index-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  min-width: 32px;
  height: 28px;
  padding: 0 9px;
  border-radius: var(--radius-pill);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  color: var(--color-text-strong);
  font-size: 12px;
  font-weight: 600;
}

.compact-input {
  box-sizing: border-box;
  width: 100%;
  height: 36px;
  padding: 6px 10px;
  border: 1px solid var(--color-border-strong);
  border-radius: 8px;
  background: var(--color-surface);
  color: var(--color-text-strong);
  font: inherit;
  font-size: 14px;
  outline: none;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;
}

.compact-input::placeholder {
  color: var(--color-placeholder);
}

.compact-input:hover:not(:focus) {
  border-color: rgb(0 0 0 / 20%);
}

.compact-input:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgb(0 113 227 / 14%);
}

.name-input {
  flex: 1;
  min-width: 0;
  font-weight: 500;
}

.remove-icon-btn {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 1px solid var(--color-danger-border);
  border-radius: 8px;
  background: var(--color-surface);
  color: var(--color-danger);
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;
}

.remove-icon-btn:hover {
  background: var(--color-danger-soft);
  border-color: var(--color-danger);
}

.remove-icon-btn svg {
  width: 15px;
  height: 15px;
}

.params-grid {
  display: grid;
  grid-template-columns: 0.75fr 0.9fr 1.65fr 0.75fr;
  gap: 8px;
}

.compact-field {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.compact-field span {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--color-text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.calc-strip {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 8px;
  padding-top: 8px;
  border-top: 1px dashed var(--color-border-strong);
  font-size: 12.5px;
  color: var(--color-text-muted);
}

.calc-part strong {
  color: var(--color-text-strong);
  font-weight: 600;
}

.dot {
  color: var(--color-placeholder);
}

.calc-total {
  margin-left: auto;
  padding: 2px 9px;
  border-radius: var(--radius-pill);
  background: var(--color-success-soft);
  border: 1px solid var(--color-success-border);
  color: var(--color-success-text);
  font-size: 12.5px;
}

.calc-total strong {
  font-weight: 700;
}

@media (max-width: 680px) {
  .params-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .calc-total {
    margin-left: 0;
  }
}
</style>
