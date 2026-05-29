import type { Bet } from '@/types'
import { betsMock } from '@/mocks/bets.mock'
import { delay } from './delay'

export async function fetchBets(): Promise<Bet[]> {
  await delay()

  return betsMock
}
