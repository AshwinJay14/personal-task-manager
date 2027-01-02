import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { expect, it } from 'vitest'
import { sampleTasks } from '../test/sampleTasks'
import { TaskBrowser } from './TaskBrowser'

it('filters the tasks by search, then shows them all again when cleared', async () => {
  const user = userEvent.setup()
  render(<TaskBrowser tasks={sampleTasks} />, { wrapper: MemoryRouter })

  await user.type(screen.getByLabelText('Search tasks'), 'phone')
  expect(screen.getByText('Showing 1 of 2 tasks')).toBeVisible()
  expect(screen.queryByText('Call a friend')).not.toBeInTheDocument()

  await user.type(screen.getByLabelText('Search tasks'), 'zzz')
  await user.click(screen.getByRole('button', { name: 'Clear filters' }))
  expect(screen.getByText('Showing 2 of 2 tasks')).toBeVisible()
})
