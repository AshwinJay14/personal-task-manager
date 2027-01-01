import { useState, type FormEvent } from 'react'
import { login } from '../services/authService'
import { useAuthStore } from '../stores/authStore'
import type { LoginValues } from '../types/auth'
import { validateLogin } from '../utils/validateLogin'
import { Button } from './Button'
import { TextField } from './TextField'

type TouchedFields = Partial<Record<keyof LoginValues, boolean>>

export function LoginForm() {
  const startSession = useAuthStore((store) => store.startSession)
  // The password stays in local state and is never saved anywhere.
  const [values, setValues] = useState<LoginValues>({ email: '', password: '' })
  const [touched, setTouched] = useState<TouchedFields>({})
  const [isLoggingIn, setIsLoggingIn] = useState(false)
  const [loginFailed, setLoginFailed] = useState(false)

  const errors = validateLogin(values)
  const isValid = Object.keys(errors).length === 0

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!isValid || isLoggingIn) return

    setIsLoggingIn(true)
    setLoginFailed(false)
    try {
      // LoginPage moves the user on once the session has started.
      startSession(await login({ ...values, email: values.email.trim() }))
    } catch {
      setLoginFailed(true)
      setIsLoggingIn(false)
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <TextField
        label="Email (required)"
        type="email"
        autoComplete="username"
        value={values.email}
        required
        error={touched.email ? errors.email : undefined}
        onChange={(email) => setValues((current) => ({ ...current, email }))}
        onBlur={() => setTouched((current) => ({ ...current, email: true }))}
      />
      <TextField
        label="Password (required)"
        type="password"
        autoComplete="current-password"
        value={values.password}
        required
        error={touched.password ? errors.password : undefined}
        onChange={(password) => setValues((current) => ({ ...current, password }))}
        onBlur={() => setTouched((current) => ({ ...current, password: true }))}
      />

      {loginFailed && (
        <p className="field-error" role="alert">
          Email or password is incorrect.
        </p>
      )}

      <div className="actions">
        <Button type="submit" disabled={!isValid || isLoggingIn}>
          {isLoggingIn ? 'Logging in…' : 'Log in'}
        </Button>
      </div>
    </form>
  )
}
