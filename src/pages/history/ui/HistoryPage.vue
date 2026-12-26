<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useContractHistory, type HistoryItem } from '@/features/contract-history'
import { ContractHistory } from '@/widgets/contract-history'

const router = useRouter()
const { history, removeItem, clearHistory, selectForCopy } = useContractHistory()

function handleCopy(item: HistoryItem): void {
  selectForCopy(item)
  router.push('/')
}
</script>

<template>
  <ContractHistory
    :items="history"
    @copy="handleCopy"
    @remove="removeItem"
    @clear="clearHistory"
  />
</template>
