import { Button } from '../components/Button'
import { StatusMessage } from '../components/StatusMessage'
import { TaskCard } from '../components/TaskCard'
import { useTasks } from '../hooks/useTasks'

export function TaskListPage() {
  const { state, retry } = useTasks()

  return (
    <>
      <h1>Tasks</h1>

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
        <StatusMessage kind="empty" message="You have no tasks yet." />
      )}

      {state.status === 'success' && state.tasks.length > 0 && (
        <ul className="task-list">
          {state.tasks.map((task) => (
            <li key={task.id}>
              <TaskCard task={task} />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
