import type { Currency } from './common'

export interface CakeSlide {
  img: string
}

export interface Cake {
  id: number
  name: string
  slug: string
  startDate: string
  endDate: string
  filling: number
  address: string
  delivery: boolean
  startBet: number
  currency: Currency
  minStep: number
  active: boolean
  creator: boolean
  img: string
  slides: CakeSlide[]
  description: string
}
