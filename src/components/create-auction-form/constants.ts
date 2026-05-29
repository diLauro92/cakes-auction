import type { FillingType, WeightUnit } from '@/types'

interface RadioOption<T extends string> {
  value: T
  label: string
}

export const FILLING_TYPE_OPTIONS: RadioOption<FillingType>[] = [
  { value: 'standard', label: 'Стандартная начинка' },
  { value: 'custom', label: 'Индивидуальная начинка' },
]

export const WEIGHT_UNIT_OPTIONS: RadioOption<WeightUnit>[] = [
  { value: 'grams', label: 'Вес (граммы)' },
  { value: 'pieces', label: 'Штуки' },
]

export const DURATION_OPTIONS = [
  { value: '6', label: '6 часов' },
  { value: '12', label: '12 часов' },
  { value: '24', label: '24 часа' },
  { value: '48', label: '48 часов' },
]
