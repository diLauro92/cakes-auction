import type { Cake } from '@/types'
import { cakesMock } from '@/mocks/cakes.mock'
import { delay } from './delay'

export async function fetchCakes(): Promise<Cake[]> {
  await delay()

  return cakesMock
}

export async function fetchCakeBySlug(slug: string): Promise<Cake | null> {
  await delay()

  return cakesMock.find((cake: { slug: string }) => cake.slug === slug) ?? null
}
