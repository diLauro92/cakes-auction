export type FillingType = 'standard' | 'custom'
export type WeightUnit = 'grams' | 'pieces'

export interface CreateAuctionForm {
  city: string
  name: string
  startBet: string
  minStep: string
  startDate: string
  startTime: string
  duration: string
  fillingType: FillingType
  standardFilling: string
  customFilling: string
  weightUnit: WeightUnit
  weightValue: string
  piecesValue: string
  address: string
  hasDelivery: boolean
  deliveryPrice: string
  description: string
}

export type CreateAuctionErrors = Partial<Record<keyof CreateAuctionForm, string>>
