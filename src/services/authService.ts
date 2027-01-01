import type { LoginValues, Session } from '../types/auth'

const LOGIN_DELAY_MS = 400

// This is a demo account, not a real secret. Anyone can read the code that
// runs in a browser, so a real app would check the password on a server.
export const demoAccount: LoginValues = {
  email: 'demo@example.com',
  password: 'Password123',
}

export async function login({ email, password }: LoginValues): Promise<Session> {
  await new Promise((resolve) => setTimeout(resolve, LOGIN_DELAY_MS))

  if (email.toLowerCase() !== demoAccount.email || password !== demoAccount.password) {
    throw new Error('Incorrect email or password')
  }

  // A real server would sign the token so that it could not be faked.
  return { token: `demo-token-${crypto.randomUUID()}`, email: demoAccount.email }
}
