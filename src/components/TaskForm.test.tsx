import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import type { TaskFormValues } from '../types/task'
import { TaskForm } from './TaskForm'

const startingValues: TaskFormValues = {
  title: '',
  description: '',
  category: 'Personal',
  priority: 'medium',
  status: 'todo',
  dueDate: '2099-01-10',
}

function renderForm(onSubmit: (values: TaskFormValues) => Promise<void>) {
  render(
    <MemoryRouter>
      <TaskForm
        initialValues={startingValues}
        submitLabel="Add task"
        cancelTo="/tasks"
        onSubmit={onSubmit}
      />
    </MemoryRouter>,
  )
}

describe('TaskForm', () => {
  it('shows an error and stays disabled while the title is too short', async () => {
    const user = userEvent.setup()
    renderForm(vi.fn())

    await user.type(screen.getByLabelText(/title/i), 'ab')
    await user.tab()

    expect(screen.getByText('Title must be at least 3 characters.')).toBeVisible()
    expect(screen.getByLabelText(/title/i)).toBeInvalid()
    expect(screen.getByRole('button', { name: 'Add task' })).toBeDisabled()
  })

  it('submits the values with extra spaces removed', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn(async () => {})
    renderForm(onSubmit)

    await user.type(screen.getByLabelText(/title/i), '  Book dentist  ')
    await user.selectOptions(screen.getByLabelText('Priority'), 'High')
    await user.click(screen.getByRole('button', { name: 'Add task' }))

    expect(onSubmit).toHaveBeenCalledExactlyOnceWith({
      ...startingValues,
      title: 'Book dentist',
      priority: 'high',
    })
  })
})
