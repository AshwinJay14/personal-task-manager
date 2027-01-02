import { describe, expect, it } from 'vitest'
import { demoAccount, login } from './authService'

describe('login', () => {
  it('returns a token for the demo account, without the password', async () => {
    const session = await login(demoAccount)

    expect(session.token).toMatch(/^demo-token-/)
    expect(session.email).toBe(demoAccount.email)
    expect(JSON.stringify(session)).not.toContain(demoAccount.password)
  })

  it('refuses a wrong password', async () => {
    await expect(login({ ...demoAccount, password: 'WrongPassword' })).rejects.toThrow(
      'Incorrect email or password',
    )
  })
})
