<script setup lang="ts">
import { type AuctionTab, useCakesStore } from '@/stores'

interface TabOption {
  id: AuctionTab
  label: string
}

const TABS: TabOption[] = [
  { id: 'now', label: 'Проходят сейчас' },
  { id: 'future', label: 'Запланированные' },
  { id: 'my', label: 'Мой аукцион' },
]

const cakesStore = useCakesStore()

function selectTab(id: AuctionTab): void {
  cakesStore.setActiveTab(id)
}
</script>

<template>
  <div class="auction-tabs">
    <button
      v-for="tab in TABS"
      :key="tab.id"
      type="button"
      class="auction-tabs__item"
      :class="{ 'auction-tabs__item--active': tab.id === cakesStore.activeTab }"
      @click="selectTab(tab.id)"
    >
      {{ tab.label }}
    </button>
  </div>
</template>

<style src="./style.scss" lang="scss"></style>
