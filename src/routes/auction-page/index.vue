<script setup lang="ts">
import { onMounted } from 'vue'
import { useCakesStore, useReferencesStore } from '@/stores'
import type { BreadcrumbItem } from '@/types'
import BreadCrumbs from '@/components/bread-crumbs/index.vue'
import AuctionTabs from '@/components/auction-tabs/index.vue'
import AuctionCard from '@/components/auction-card/index.vue'
import AppButton from '@/common-components/app-button/index.vue'
import CreateAuctionForm from '@/components/create-auction-form/index.vue'

import { ref } from 'vue'

const PAGE_DESCRIPTION =
  'Бывает, заказчик не хочет выкупать заказанный им торт, и кондитер ' +
  'остаётся с тортом и без прибыли. Здесь вы можете продать торт ' +
  'иному лицу, либо купить его.'

const breadcrumbs: BreadcrumbItem[] = [{ label: 'Главная', to: '/' }, { label: 'Аукцион' }]

const cakesStore = useCakesStore()
const referencesStore = useReferencesStore()

const isCreateOpen = ref(false)
function onCreateClick(): void {
  isCreateOpen.value = true
}

onMounted(() => {
  cakesStore.loadCakes()
  referencesStore.loadReferences()
})
</script>

<template>
  <main class="auction-page">
    <bread-crumbs :items="breadcrumbs" />

    <div class="auction-page__title-block">
      <h1 class="auction-page__title">Аукцион</h1>
      <p class="auction-page__description">{{ PAGE_DESCRIPTION }}</p>
    </div>

    <div class="auction-page__body">
      <div class="auction-page__header">
        <auction-tabs />
        <app-button class="auction-page__create-btn" @click="onCreateClick">
          Создать аукцион
        </app-button>
      </div>

      <div v-if="cakesStore.isLoading" class="auction-page__state">Загрузка лотов…</div>

      <div v-else-if="!cakesStore.filteredCakes.length" class="auction-page__state">
        В этой категории пока нет лотов
      </div>

      <div v-else class="auction-page__grid">
        <auction-card v-for="cake in cakesStore.filteredCakes" :key="cake.id" :cake="cake" />
      </div>
    </div>
  </main>
  <create-auction-form v-model="isCreateOpen" />
</template>

<style src="./style.scss" lang="scss"></style>
