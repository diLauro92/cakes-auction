import { reactive } from 'vue'

import type { RegistrationForm, RegistrationErrors } from '@/types'
import { isValidEmail, isValidPhone } from '@/helpers/validation'
import { REGISTRATION_FIELDS } from '../../constants'

function createEmptyForm(): RegistrationForm {
  return {
    firstName: '',
    lastName: '',
    middleName: '',
    phone: '',
    email: '',
    city: '',
  }
}

export function useRegistrationForm() {
  const form = reactive<RegistrationForm>(createEmptyForm())
  const errors = reactive<RegistrationErrors>({})

  function clearErrors(): void {
    for (const key of Object.keys(errors)) {
      delete errors[key as keyof RegistrationForm]
    }
  }

  function validate(): boolean {
    const next: RegistrationErrors = {}

    for (const field of REGISTRATION_FIELDS) {
      if (!form[field.key].trim()) {
        next[field.key] = `Пожалуйста, введите поле «${field.label}»`
      }
    }

    if (!form.phone) {
      next.phone = 'Пожалуйста, введите телефон'
    } else if (!isValidPhone(form.phone)) {
      next.phone = 'Пожалуйста, введите корректный номер'
    }

    if (form.email.trim() && !isValidEmail(form.email)) {
      next.email = 'Пожалуйста, введите корректный E-mail'
    }

    clearErrors()
    Object.assign(errors, next)

    return Object.keys(next).length === 0
  }

  function clearFieldError(key: keyof RegistrationForm): void {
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
