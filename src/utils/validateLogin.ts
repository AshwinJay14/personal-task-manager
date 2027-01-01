import type { LoginValues } from '../types/auth'

export const PASSWORD_MIN = 8

export type LoginErrors = Partial<Record<keyof LoginValues, string>>

// Some text, an @, some more text, a dot and an ending, with no spaces.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Returns one message per invalid field, or an empty object if all is well */
export function validateLogin({ email, password }: LoginValues): LoginErrors {
  const errors: LoginErrors = {}

  if (!email.trim()) errors.email = 'Enter your email address.'
  else if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'Enter a valid email address, such as name@example.com.'
  }

  if (!password) errors.password = 'Enter your password.'
  else if (password.length < PASSWORD_MIN) {
    errors.password = `Password must be at least ${PASSWORD_MIN} characters.`
  }

  return errors
}
