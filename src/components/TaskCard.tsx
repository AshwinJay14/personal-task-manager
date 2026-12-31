import { Link } from 'react-router'
import type { Task } from '../types/task'
import { TaskFacts } from './TaskFacts'

interface TaskCardProps {
  task: Task
}

export function TaskCard({ task }: TaskCardProps) {
  return (
    <article className="task-card">
      <h2>
        <Link to={`/tasks/${task.id}`}>{task.title}</Link>
      </h2>
      {task.description && <p>{task.description}</p>}
      <TaskFacts task={task} />
    </article>
  )
}
