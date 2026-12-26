<script setup lang="ts">
import { computed } from 'vue'
import { isProductComplete, type CalculatedProduct, type ProductItem } from '@/entities/contract'
import { BaseButton, SectionCard } from '@/shared'
import ProductCard from './ProductCard.vue'

const props = defineProps<{
  products: ProductItem[]
  calculatedProducts: CalculatedProduct[]
}>()

const emit = defineEmits<{
  add: []
  remove: [id: number]
}>()

const canAddProduct = computed(() => props.products.every(isProductComplete))
</script>

<template>
  <SectionCard>
    <div class="section-heading">
      <div class="heading-left">
        <span class="section-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
            <path d="m3.3 7 8.7 5 8.7-5" />
            <path d="M12 22V12" />
          </svg>
        </span>
        <div>
          <div class="title-row">
            <h2>Товары</h2>
            <span class="count-pill">{{ products.length }}</span>
          </div>
          <p class="section-subtitle">Цена указывается за единицу без НДС</p>
        </div>
      </div>

      <BaseButton
        variant="secondary"
        :disabled="!canAddProduct"
        :title="canAddProduct ? 'Добавить ещё одну позицию' : 'Заполните все поля текущих товаров'"
        @click="emit('add')"
      >
        <span class="plus-icon" aria-hidden="true">+</span>
        Добавить
      </BaseButton>
    </div>

    <div class="products-list">
      <ProductCard
        v-for="(product, index) in products"
        :key="product.id"
        :model-value="product"
        :index="index"
        :calculated="calculatedProducts[index]"
        :can-remove="products.length > 1"
        @remove="emit('remove', $event)"
      />
    </div>
  </SectionCard>
</template>

<style scoped>
.section-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--color-surface-muted);
}

.heading-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.section-icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border-radius: var(--radius-card);
  background: var(--color-surface-muted);
  color: var(--color-text-strong);
}

.section-icon svg {
  width: 18px;
  height: 18px;
}

.title-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.section-heading h2 {
  margin: 0;
  font-size: 17px;
  font-weight: 700;
  color: var(--color-text-strong);
  letter-spacing: -0.01em;
}

.count-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 20px;
  padding: 0 7px;
  border-radius: var(--radius-pill);
  background: var(--color-surface-muted);
  color: var(--color-text-muted);
  font-size: 11.5px;
  font-weight: 700;
}

.section-subtitle {
  margin: 1px 0 0;
  font-size: 12.5px;
  color: var(--color-text-muted);
}

.plus-icon {
  font-size: 17px;
  font-weight: 600;
  line-height: 1;
}

.products-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

@media (max-width: 600px) {
  .section-heading {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
