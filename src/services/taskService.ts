import type { Task, TaskFormValues } from '../types/task'

// BASE_URL is the "base" value from vite.config.ts, so this path works
// both locally and on GitHub Pages.
const TASKS_URL = `${import.meta.env.BASE_URL}data/tasks.json`
const SAVE_DELAY_MS = 400

// Stands in for a real database. It lives in memory, so refreshing the page
// clears it and the tasks are loaded from the JSON file again.
let savedTasks: Task[] | null = null

function simulateSaveDelay() {
  return new Promise((resolve) => setTimeout(resolve, SAVE_DELAY_MS))
}

export async function getTasks(): Promise<Task[]> {
  if (savedTasks) return savedTasks

  const response = await fetch(TASKS_URL)

  // fetch() only rejects on network failure, so HTTP errors such as 404
  // have to be checked separately.
  if (!response.ok) {
    throw new Error(`Could not load tasks (status ${response.status})`)
  }

  const tasks: Task[] = await response.json()
  // Keeps any changes saved while this request was still loading.
  savedTasks ??= tasks
  return savedTasks
}

export async function createTask(values: TaskFormValues): Promise<Task> {
  await simulateSaveDelay()
  const tasks = await getTasks()
  const task: Task = { id: crypto.randomUUID(), ...values }
  savedTasks = [...tasks, task]
  return task
}

export async function updateTask(id: string, values: TaskFormValues): Promise<Task> {
  await simulateSaveDelay()
  const tasks = await getTasks()
  if (!tasks.some((task) => task.id === id)) {
    throw new Error(`Could not update task ${id} because it does not exist`)
  }

  const updatedTask: Task = { id, ...values }
  savedTasks = tasks.map((task) => (task.id === id ? updatedTask : task))
  return updatedTask
}

export async function deleteTask(id: string): Promise<void> {
  await simulateSaveDelay()
  const tasks = await getTasks()
  if (!tasks.some((task) => task.id === id)) {
    throw new Error(`Could not delete task ${id} because it does not exist`)
  }

  savedTasks = tasks.filter((task) => task.id !== id)
}
