import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { City, Filling } from '@/types'
import { fetchCities, fetchFillings } from '@/api/references.api.ts'

export const useReferencesStore = defineStore('references', () => {
  const cities = ref<City[]>([])
  const fillings = ref(<Filling[]>[])
  const isLoaded = ref(false)

  async function loadReferences(): Promise<void> {
    if (isLoaded.value) return

    const [citiesData, fillingData] = await Promise.all([fetchCities(), fetchFillings()])

    cities.value = citiesData
    fillings.value = fillingData
    isLoaded.value = true
  }

  function getFillingById(id: number): Filling | undefined {
    return fillings.value.find((filling) => filling.id === id)
  }

  return {
    cities,
    fillings,
    isLoaded,
    loadReferences,
    getFillingById,
  }
})
