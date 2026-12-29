import type { Task, TaskPriority, TaskStatus } from '../types/task'

const priorityLabels: Record<TaskPriority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
}

const statusLabels: Record<TaskStatus, string> = {
  todo: 'To do',
  'in-progress': 'In progress',
  done: 'Done',
}

function formatDate(date: string) {
  // Adding a time makes JavaScript read the date in the user's time zone.
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

interface TaskCardProps {
  task: Task
}

export function TaskCard({ task }: TaskCardProps) {
  return (
    <article className="task-card">
      <h2>{task.title}</h2>
      <p>{task.description}</p>
      <dl className="task-details">
        <div>
          <dt>Status</dt>
          <dd>{statusLabels[task.status]}</dd>
        </div>
        <div>
          <dt>Priority</dt>
          <dd>{priorityLabels[task.priority]}</dd>
        </div>
        <div>
          <dt>Category</dt>
          <dd>{task.category}</dd>
        </div>
        <div>
          <dt>Due</dt>
          <dd>
            <time dateTime={task.dueDate}>{formatDate(task.dueDate)}</time>
          </dd>
        </div>
      </dl>
    </article>
  )
}
