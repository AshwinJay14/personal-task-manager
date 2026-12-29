import type { Task } from '../types/task'

// BASE_URL is the "base" value from vite.config.ts, so this path works
// both locally and on GitHub Pages.
const TASKS_URL = `${import.meta.env.BASE_URL}data/tasks.json`

export async function getTasks(): Promise<Task[]> {
  const response = await fetch(TASKS_URL)

  // fetch() only rejects on network failure, so HTTP errors such as 404
  // have to be checked separately.
  if (!response.ok) {
    throw new Error(`Could not load tasks (status ${response.status})`)
  }

  const tasks: Task[] = await response.json()
  return tasks
}
