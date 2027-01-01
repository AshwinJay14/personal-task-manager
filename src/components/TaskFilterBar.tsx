import type { TaskPriority, TaskStatus } from '../types/task'
import type { SortOption, TaskFilters } from '../utils/filterTasks'
import { priorityOptions, statusOptions, type SelectOption } from '../utils/taskOptions'
import { SelectField } from './SelectField'
import { TextField } from './TextField'

const priorityFilterOptions: SelectOption<TaskPriority | 'all'>[] = [
  { value: 'all', label: 'All priorities' },
  ...priorityOptions,
]

const statusFilterOptions: SelectOption<TaskStatus | 'all'>[] = [
  { value: 'all', label: 'All statuses' },
  ...statusOptions,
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
    <search className="filter-bar" aria-label="Filter tasks">
      <TextField
        label="Search tasks"
        type="search"
        value={filters.search}
        onChange={(search) => onChange({ ...filters, search })}
      />
      <SelectField
        label="Category"
        value={filters.category}
        options={categoryOptions}
        onChange={(category) => onChange({ ...filters, category })}
      />
      <SelectField
        label="Priority"
        value={filters.priority}
        options={priorityFilterOptions}
        onChange={(priority) => onChange({ ...filters, priority })}
      />
      <SelectField
        label="Status"
        value={filters.status}
        options={statusFilterOptions}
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
