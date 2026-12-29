import { TaskCard } from '../components/TaskCard'
import { useTasks } from '../hooks/useTasks'

export function TaskListPage() {
  const { state, retry } = useTasks()

  return (
    <>
      <h1>Tasks</h1>

      {state.status === 'loading' && <p role="status">Loading tasks…</p>}

      {state.status === 'error' && (
        <div role="alert">
          <p>Sorry, your tasks could not be loaded.</p>
          <button type="button" onClick={retry}>
            Try again
          </button>
        </div>
      )}

      {state.status === 'success' && state.tasks.length === 0 && (
        <p>You have no tasks yet.</p>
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
