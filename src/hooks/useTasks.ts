import { useEffect, useState } from 'react'
import { getTasks } from '../services/taskService'
import type { Task } from '../types/task'

type TasksState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; tasks: Task[] }

export function useTasks() {
  const [state, setState] = useState<TasksState>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    // Stops an old request from updating state after the page has closed.
    let ignore = false

    async function loadTasks() {
      try {
        const tasks = await getTasks()
        if (!ignore) setState({ status: 'success', tasks })
      } catch (error) {
        console.error(error)
        if (!ignore) setState({ status: 'error' })
      }
    }

    void loadTasks()

    return () => {
      ignore = true
    }
  }, [attempt])

  function retry() {
    setState({ status: 'loading' })
    setAttempt((current) => current + 1)
  }

  return { state, retry }
}
