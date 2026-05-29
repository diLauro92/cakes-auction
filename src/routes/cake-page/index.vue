<script setup lang="ts">
import { computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'

import { useCakesStore, useBetsStore } from '@/stores'
import type { BreadcrumbItem } from '@/types'
import BreadCrumbs from '@/components/bread-crumbs/index.vue'
import CakeSlider from '@/components/cake-slider/index.vue'
import CakeInfo from '@/components/cake-info/index.vue'
import CakeAuctionBlock from '@/components/cake-auction-block/index.vue'

const route = useRoute()
const cakesStore = useCakesStore()
const betsStore = useBetsStore()

const slug = computed(() => String(route.params.slug))
const cake = computed(() => cakesStore.currentCake)

const breadcrumbs = computed<BreadcrumbItem[]>(() => [
  { label: 'Главная', to: '/' },
  { label: 'Аукцион', to: '/' },
  { label: cake.value?.name ?? 'Торт' },
])

watch(
  slug,
  (value) => {
    cakesStore.loadCakeBySlug(value)
  },
  { immediate: true },
)

onMounted(() => {
  betsStore.loadBets()
})
</script>

<template>
  <main class="cake-page">
    <bread-crumbs :items="breadcrumbs" />

    <div v-if="cakesStore.isLoading" class="cake-page__state">Загрузка…</div>

    <div v-else-if="!cake" class="cake-page__state">
      <p>Торт не найден</p>
      <router-link to="/" class="cake-page__back"> Вернуться к аукциону </router-link>
    </div>

    <template v-else>
      <div class="cake-page__content">
        <div class="cake-page__images">
          <cake-slider :cake="cake" />
        </div>
        <div class="cake-page__info">
          <cake-info :cake="cake" />
        </div>
      </div>

      <div class="cake-page__bets">
        <cake-auction-block :cake="cake" />
      </div>
    </template>
  </main>
</template>

<style src="./style.scss" lang="scss"></style>
