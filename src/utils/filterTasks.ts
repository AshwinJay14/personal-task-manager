import type { Task, TaskPriority, TaskStatus } from '../types/task'

export type SortOption = 'due-soonest' | 'due-latest' | 'priority' | 'title'

export interface TaskFilters {
  search: string
  category: string
  priority: TaskPriority | 'all'
  status: TaskStatus | 'all'
  sort: SortOption
}

export const defaultFilters: TaskFilters = {
  search: '',
  category: 'all',
  priority: 'all',
  status: 'all',
  sort: 'due-soonest',
}

const priorityOrder: Record<TaskPriority, number> = { high: 0, medium: 1, low: 2 }

function compareTasks(a: Task, b: Task, sort: SortOption) {
  switch (sort) {
    // YYYY-MM-DD dates are in the right order when compared as text.
    case 'due-soonest':
      return a.dueDate.localeCompare(b.dueDate)
    case 'due-latest':
      return b.dueDate.localeCompare(a.dueDate)
    case 'priority':
      return priorityOrder[a.priority] - priorityOrder[b.priority]
    case 'title':
      return a.title.localeCompare(b.title)
  }
}

export function filterTasks(tasks: Task[], filters: TaskFilters): Task[] {
  const search = filters.search.trim().toLowerCase()

  // filter() returns a new array, so sorting it does not change the original.
  return tasks
    .filter(
      (task) =>
        `${task.title} ${task.description}`.toLowerCase().includes(search) &&
        (filters.category === 'all' || task.category === filters.category) &&
        (filters.priority === 'all' || task.priority === filters.priority) &&
        (filters.status === 'all' || task.status === filters.status),
    )
    .sort((a, b) => compareTasks(a, b, filters.sort))
}
