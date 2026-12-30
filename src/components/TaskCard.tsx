import type { Task } from '../types/task'
import { TaskFacts } from './TaskFacts'

interface TaskCardProps {
  task: Task
}

export function TaskCard({ task }: TaskCardProps) {
  return (
    <article className="task-card">
      <h2>{task.title}</h2>
      <p>{task.description}</p>
      <TaskFacts task={task} />
    </article>
  )
}
