const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MIN_PHONE_DIGITS = 10

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value)
}

export function isValidPhone(value: string): boolean {
  return value.length >= MIN_PHONE_DIGITS
}

export function isPositiveNumber(value: string): boolean {
  if (!value.trim()) {
    return false
  }

  const parsed = Number(value)

  return !Number.isNaN(parsed) && parsed > 0
}
