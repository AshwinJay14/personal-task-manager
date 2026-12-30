import type { Task, TaskPriority, TaskStatus } from '../types/task'
import { formatDate, priorityLabels, statusLabels } from '../utils/taskFormat'
import { Badge, type BadgeTone } from './Badge'

const statusTones: Record<TaskStatus, BadgeTone> = {
  todo: 'neutral',
  'in-progress': 'blue',
  done: 'green',
}

const priorityTones: Record<TaskPriority, BadgeTone> = {
  low: 'neutral',
  medium: 'amber',
  high: 'red',
}

interface TaskFactsProps {
  task: Task
}

export function TaskFacts({ task }: TaskFactsProps) {
  return (
    <dl className="task-facts">
      <div>
        <dt>Status</dt>
        <dd>
          <Badge tone={statusTones[task.status]}>{statusLabels[task.status]}</Badge>
        </dd>
      </div>
      <div>
        <dt>Priority</dt>
        <dd>
          <Badge tone={priorityTones[task.priority]}>{priorityLabels[task.priority]}</Badge>
        </dd>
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
  )
}
