import type { RegistrationForm } from '@/types'

interface RegistrationField {
  key: keyof RegistrationForm
  label: string
  placeholder: string
}

export const REGISTRATION_FIELDS: RegistrationField[] = [
  { key: 'firstName', label: 'Имя', placeholder: 'Иван' },
  { key: 'lastName', label: 'Фамилия', placeholder: 'Иванов' },
  { key: 'middleName', label: 'Отчество', placeholder: 'Иванович' },
  { key: 'email', label: 'E-mail', placeholder: 'pochta@mail.ru' },
  { key: 'city', label: 'Город', placeholder: 'Москва' },
]
