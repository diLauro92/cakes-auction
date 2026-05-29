import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { Cake } from '@/types'
import { fetchCakeBySlug, fetchCakes } from '@/api/cakes.api.ts'

export type AuctionTab = 'now' | 'future' | 'my'

const TAB_FILTERS: Record<AuctionTab, (cake: Cake) => boolean> = {
  now: (cake) => cake.active,
  future: (cake: Cake) => !cake.active,
  my: (cake: Cake) => cake.creator,
}

export const useCakesStore = defineStore('cakes', () => {
  const cakes = ref<Cake[]>([])
  const currentCake = ref<Cake | null>(null)
  const activeTab = ref<AuctionTab>('now')
  const isLoading = ref(false)

  const filteredCakes = computed<Cake[]>(() => cakes.value.filter(TAB_FILTERS[activeTab.value]))

  async function loadCakes(): Promise<void> {
    if (cakes.value.length) return

    isLoading.value = true
    try {
      cakes.value = await fetchCakes()
    } finally {
      isLoading.value = false
    }
  }

  async function loadCakeBySlug(slug: string): Promise<void> {
    isLoading.value = true
    try {
      currentCake.value = await fetchCakeBySlug(slug)
    } finally {
      isLoading.value = false
    }
  }

  function setActiveTab(tab: AuctionTab): void {
    activeTab.value = tab
  }

  return {
    cakes,
    currentCake,
    activeTab,
    isLoading,
    filteredCakes,
    loadCakes,
    loadCakeBySlug,
    setActiveTab,
  }
})
