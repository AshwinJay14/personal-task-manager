import { Button } from '../components/Button'
import { ButtonLink } from '../components/ButtonLink'
import { PageHeading } from '../components/PageHeading'
import { StatusMessage } from '../components/StatusMessage'
import { TaskBrowser } from '../components/TaskBrowser'
import { useTasks } from '../hooks/useTasks'

export function TaskListPage() {
  const { state, retry } = useTasks()

  return (
    <>
      <PageHeading>Tasks</PageHeading>

      {state.status === 'loading' && (
        <StatusMessage kind="loading" message="Loading tasks…" />
      )}

      {state.status === 'error' && (
        <StatusMessage
          kind="error"
          message="Sorry, your tasks could not be loaded."
          action={<Button onClick={retry}>Try again</Button>}
        />
      )}

      {state.status === 'success' && state.tasks.length === 0 && (
        <StatusMessage
          kind="empty"
          message="You have no tasks yet."
          action={<ButtonLink to="/tasks/new">Add your first task</ButtonLink>}
        />
      )}

      {state.status === 'success' && state.tasks.length > 0 && (
        <TaskBrowser tasks={state.tasks} />
      )}
    </>
  )
}
