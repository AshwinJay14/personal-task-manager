import type { ReactNode } from 'react'
import { useParams } from 'react-router'
import { useTasks } from '../hooks/useTasks'
import type { Task } from '../types/task'
import { Button } from './Button'
import { ButtonLink } from './ButtonLink'
import { PageHeading } from './PageHeading'
import { StatusMessage } from './StatusMessage'

interface TaskLoaderProps {
  /** Receives the loaded task and returns what to show for it */
  children: (task: Task) => ReactNode
}

// Finds the task in the address and handles the loading, error and not-found
// states, so the detail and edit pages do not have to repeat them.
export function TaskLoader({ children }: TaskLoaderProps) {
  // The name matches ":taskId" in the route, so /tasks/task-1 gives "task-1".
  const { taskId } = useParams()
  const { state, retry } = useTasks()

  if (state.status === 'loading') {
    return <StatusMessage kind="loading" message="Loading task…" />
  }

  if (state.status === 'error') {
    return (
      <StatusMessage
        kind="error"
        message="Sorry, this task could not be loaded."
        action={<Button onClick={retry}>Try again</Button>}
      />
    )
  }

  const task = state.tasks.find((item) => item.id === taskId)

  if (!task) {
    return (
      <>
        <PageHeading>Task not found</PageHeading>
        <StatusMessage
          kind="empty"
          message="This task does not exist or has been deleted."
          action={<ButtonLink to="/tasks">Back to tasks</ButtonLink>}
        />
      </>
    )
  }

  return children(task)
}
