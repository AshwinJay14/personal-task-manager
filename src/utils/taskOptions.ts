import type { TaskPriority, TaskStatus } from '../types/task'
import { priorityLabels, statusLabels } from './taskFormat'

export interface SelectOption<Value extends string> {
  value: Value
  label: string
}

export const priorityOptions: SelectOption<TaskPriority>[] = [
  { value: 'high', label: priorityLabels.high },
  { value: 'medium', label: priorityLabels.medium },
  { value: 'low', label: priorityLabels.low },
]

export const statusOptions: SelectOption<TaskStatus>[] = [
  { value: 'todo', label: statusLabels.todo },
  { value: 'in-progress', label: statusLabels['in-progress'] },
  { value: 'done', label: statusLabels.done },
]

export const categoryOptions: SelectOption<string>[] = [
  'Finance',
  'Health',
  'Home',
  'Personal',
  'University',
  'Work',
].map((category) => ({ value: category, label: category }))
