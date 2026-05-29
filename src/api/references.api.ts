import type { City, Filling } from '@/types'
import { citiesMock } from '@/mocks/cities.mock'
import { fillingsMock } from '@/mocks/fillings.mock'
import { delay } from './delay'

export async function fetchCities(): Promise<City[]> {
  await delay()

  return citiesMock
}

export async function fetchFillings(): Promise<Filling[]> {
  await delay()

  return fillingsMock
}
