import { useState } from 'react'
import type { Task } from '../types/task'
import { defaultFilters, filterTasks } from '../utils/filterTasks'
import { Button } from './Button'
import { StatusMessage } from './StatusMessage'
import { TaskCard } from './TaskCard'
import { TaskFilterBar } from './TaskFilterBar'

interface TaskBrowserProps {
  tasks: Task[]
}

export function TaskBrowser({ tasks }: TaskBrowserProps) {
  const [filters, setFilters] = useState(defaultFilters)

  // These are worked out from the tasks and filters, so they need no state.
  const visibleTasks = filterTasks(tasks, filters)
  const categories = [...new Set(tasks.map((task) => task.category))].sort()

  return (
    <>
      <TaskFilterBar filters={filters} categories={categories} onChange={setFilters} />

      <p role="status">
        Showing {visibleTasks.length} of {tasks.length} tasks
      </p>

      {visibleTasks.length === 0 ? (
        <StatusMessage
          kind="empty"
          message="No tasks match your search and filters."
          action={<Button onClick={() => setFilters(defaultFilters)}>Clear filters</Button>}
        />
      ) : (
        <ul className="task-list">
          {visibleTasks.map((task) => (
            <li key={task.id}>
              <TaskCard task={task} />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
