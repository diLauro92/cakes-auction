import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Bet } from '@/types'
import { fetchBets } from '@/api/bets.api'

export const useBetsStore = defineStore('bets', () => {
  const bets = ref<Bet[]>([])
  const isLoaded = ref(false)

  async function loadBets(): Promise<void> {
    if (isLoaded.value) return

    bets.value = await fetchBets()
    isLoaded.value = true
  }

  function getBetsByCakeId(cakeId: number): Bet[] {
    return bets.value.filter((bet) => bet.cakeId === cakeId).sort((a, b) => b.amount - a.amount)
  }

  function addBet(bet: Omit<Bet, 'id'>): void {
    const lastId = bets.value.reduce((max, item) => Math.max(max, item.id), 0)

    bets.value = [...bets.value, { ...bet, id: lastId + 1 }]
  }

  return {
    bets,
    isLoaded,
    loadBets,
    getBetsByCakeId,
    addBet,
  }
})
