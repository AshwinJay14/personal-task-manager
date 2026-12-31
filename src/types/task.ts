export type TaskPriority = 'low' | 'medium' | 'high'

export type TaskStatus = 'todo' | 'in-progress' | 'done'

export interface Task {
  id: string
  title: string
  description: string
  category: string
  priority: TaskPriority
  status: TaskStatus
  /** Date in YYYY-MM-DD format */
  dueDate: string
}

/** The parts of a task that the user fills in */
export type TaskFormValues = Omit<Task, 'id'>
