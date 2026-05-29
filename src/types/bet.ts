import type { Currency } from './common'

export interface Bet {
  id: number
  userName: string
  amount: number
  currency: Currency
  created: string
  cakeId: number
  avatar: string
}
