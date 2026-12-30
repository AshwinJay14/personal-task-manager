import type { TaskPriority, TaskStatus } from '../types/task'
import type { SortOption, TaskFilters } from '../utils/filterTasks'
import { priorityLabels, statusLabels } from '../utils/taskFormat'
import { SelectField, type SelectOption } from './SelectField'

const priorityOptions: SelectOption<TaskPriority | 'all'>[] = [
  { value: 'all', label: 'All priorities' },
  { value: 'high', label: priorityLabels.high },
  { value: 'medium', label: priorityLabels.medium },
  { value: 'low', label: priorityLabels.low },
]

const statusOptions: SelectOption<TaskStatus | 'all'>[] = [
  { value: 'all', label: 'All statuses' },
  { value: 'todo', label: statusLabels.todo },
  { value: 'in-progress', label: statusLabels['in-progress'] },
  { value: 'done', label: statusLabels.done },
]

const sortOptions: SelectOption<SortOption>[] = [
  { value: 'due-soonest', label: 'Due soonest' },
  { value: 'due-latest', label: 'Due latest' },
  { value: 'priority', label: 'Highest priority' },
  { value: 'title', label: 'Title (A to Z)' },
]

interface TaskFilterBarProps {
  filters: TaskFilters
  categories: string[]
  onChange: (filters: TaskFilters) => void
}

export function TaskFilterBar({ filters, categories, onChange }: TaskFilterBarProps) {
  const categoryOptions = [
    { value: 'all', label: 'All categories' },
    ...categories.map((category) => ({ value: category, label: category })),
  ]

  return (
    <search className="filter-bar">
      <div className="field">
        <label htmlFor="task-search">Search tasks</label>
        <input
          id="task-search"
          type="search"
          value={filters.search}
          onChange={(event) => onChange({ ...filters, search: event.target.value })}
        />
      </div>
      <SelectField
        label="Category"
        value={filters.category}
        options={categoryOptions}
        onChange={(category) => onChange({ ...filters, category })}
      />
      <SelectField
        label="Priority"
        value={filters.priority}
        options={priorityOptions}
        onChange={(priority) => onChange({ ...filters, priority })}
      />
      <SelectField
        label="Status"
        value={filters.status}
        options={statusOptions}
        onChange={(status) => onChange({ ...filters, status })}
      />
      <SelectField
        label="Sort by"
        value={filters.sort}
        options={sortOptions}
        onChange={(sort) => onChange({ ...filters, sort })}
      />
    </search>
  )
}
