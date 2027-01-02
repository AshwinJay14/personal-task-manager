import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { deleteTask } from '../services/taskService'
import { sampleTasks } from '../test/sampleTasks'
import { DeleteTaskButton } from './DeleteTaskButton'

vi.mock('../services/taskService')

describe('DeleteTaskButton', () => {
  beforeEach(() => {
    vi.mocked(deleteTask).mockReset()
    render(<DeleteTaskButton task={sampleTasks[0]} />, { wrapper: MemoryRouter })
  })

  it('does not delete anything when the user cancels', async () => {
    const user = userEvent.setup()

    await user.click(screen.getByRole('button', { name: 'Delete task' }))
    await user.click(screen.getByRole('button', { name: 'Cancel' }))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(deleteTask).not.toHaveBeenCalled()
  })

  it('shows an error and lets the user try again when deleting fails', async () => {
    const user = userEvent.setup()
    // The component logs the error, which would clutter the test output.
    vi.spyOn(console, 'error').mockImplementation(() => {})
    vi.mocked(deleteTask).mockRejectedValueOnce(new Error('Failed'))

    await user.click(screen.getByRole('button', { name: 'Delete task' }))
    await user.click(screen.getByRole('button', { name: 'Yes, delete' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('could not be deleted')
    expect(deleteTask).toHaveBeenCalledExactlyOnceWith('task-1')

    await user.click(screen.getByRole('button', { name: 'Yes, delete' }))
    expect(deleteTask).toHaveBeenCalledTimes(2)
  })
})
