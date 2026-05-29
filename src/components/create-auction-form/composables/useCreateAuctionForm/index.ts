import type { CreateAuctionErrors, CreateAuctionForm } from '@/types'
import { reactive } from 'vue'
import { isPositiveNumber } from '@/helpers/validation'

function createEmptyForm(): CreateAuctionForm {
  return {
    city: '',
    name: '',
    startBet: '',
    minStep: '',
    startDate: '',
    startTime: '',
    duration: '12',
    fillingType: 'standard',
    standardFilling: '',
    customFilling: '',
    weightUnit: 'grams',
    weightValue: '',
    piecesValue: '',
    address: '',
    hasDelivery: false,
    deliveryPrice: '',
    description: '',
  }
}

export function useCreateAuctionForm() {
  const form = reactive<CreateAuctionForm>(createEmptyForm())
  const errors = reactive<CreateAuctionErrors>({})

  function clearErrors(): void {
    for (const key of Object.keys(errors)) {
      delete errors[key as keyof CreateAuctionForm]
    }
  }

  function validate(): boolean {
    const next: CreateAuctionErrors = {}

    if (!form.city) {
      next.city = 'Выберите город'
    }
    if (!form.name.trim()) {
      next.name = 'Введите название аукциона'
    }
    if (!form.address.trim()) {
      next.address = 'Введите адрес самовывоза'
    }
    if (!form.startDate) {
      next.startDate = 'Укажите дату начала'
    }
    if (!form.startTime) {
      next.startTime = 'Укажите время начала'
    }
    if (!form.duration) {
      next.duration = 'Выберите продолжительность'
    }

    if (!isPositiveNumber(form.startBet)) {
      next.startBet = 'Укажите начальную ставку'
    }
    if (!isPositiveNumber(form.minStep)) {
      next.minStep = 'Укажите минимальный шаг'
    }

    if (form.fillingType === 'standard' && !form.standardFilling) {
      next.standardFilling = 'Выберите начинку'
    }
    if (form.fillingType === 'custom' && !form.customFilling.trim()) {
      next.customFilling = 'Введите название начинки'
    }

    if (form.weightUnit === 'grams' && !isPositiveNumber(form.weightValue)) {
      next.weightValue = 'Укажите вес'
    }
    if (form.weightUnit === 'pieces' && !isPositiveNumber(form.piecesValue)) {
      next.piecesValue = 'Укажите количество'
    }

    if (form.hasDelivery && !isPositiveNumber(form.deliveryPrice)) {
      next.deliveryPrice = 'Укажите стоимость доставки'
    }

    clearErrors()
    Object.assign(errors, next)

    return Object.keys(next).length === 0
  }

  function clearFieldError(key: keyof CreateAuctionForm): void {
    if (errors[key]) {
      delete errors[key]
    }
  }

  function reset(): void {
    Object.assign(form, createEmptyForm())
    clearErrors()
  }

  return {
    form,
    errors,
    validate,
    clearFieldError,
    reset,
  }
}
