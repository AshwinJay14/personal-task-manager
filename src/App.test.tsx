import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { demoAccount } from './services/authService'
import { getTasks } from './services/taskService'
import { useAuthStore } from './stores/authStore'
import { sampleTasks } from './test/sampleTasks'

vi.mock('./services/taskService')

describe('App', () => {
  beforeEach(() => {
    window.location.hash = '#/tasks'
    window.scrollTo = vi.fn()
    useAuthStore.getState().endSession()
    vi.mocked(getTasks).mockReset().mockResolvedValue(sampleTasks)
  })

  it('asks for a login before showing tasks, and logs out again', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(screen.getByRole('heading', { name: 'Log in' })).toBeVisible()
    await user.type(screen.getByLabelText(/email/i), demoAccount.email)
    await user.type(screen.getByLabelText(/password/i), demoAccount.password)
    await user.click(screen.getByRole('button', { name: 'Log in' }))

    expect(await screen.findByRole('link', { name: 'Pay phone bill' })).toBeVisible()

    await user.click(screen.getByRole('button', { name: 'Log out' }))
    expect(screen.getByText('You have logged out.')).toBeVisible()
    expect(useAuthStore.getState().session).toBeNull()
  })

  it('shows an error when tasks fail to load, then loads them on a retry', async () => {
    const user = userEvent.setup()
    vi.spyOn(console, 'error').mockImplementation(() => {})
    vi.mocked(getTasks).mockRejectedValueOnce(new Error('Failed'))
    useAuthStore.getState().startSession({ token: 'test', email: demoAccount.email })
    render(<App />)

    expect(screen.getByText('Loading tasks…')).toBeVisible()
    expect(await screen.findByRole('alert')).toHaveTextContent('could not be loaded')

    await user.click(screen.getByRole('button', { name: 'Try again' }))
    expect(await screen.findByRole('link', { name: 'Pay phone bill' })).toBeVisible()
  })
})
