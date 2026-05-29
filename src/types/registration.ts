export interface RegistrationForm {
  firstName: string
  lastName: string
  middleName: string
  phone: string
  email: string
  city: string
}

export type RegistrationErrors = Partial<Record<keyof RegistrationForm, string>>
