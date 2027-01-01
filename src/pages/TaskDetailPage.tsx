import { ButtonLink } from '../components/ButtonLink'
import { DeleteTaskButton } from '../components/DeleteTaskButton'
import { PageHeading } from '../components/PageHeading'
import { TaskFacts } from '../components/TaskFacts'
import { TaskLoader } from '../components/TaskLoader'

export function TaskDetailPage() {
  return (
    <TaskLoader>
      {(task) => (
        <article>
          <PageHeading>{task.title}</PageHeading>
          {task.description && <p>{task.description}</p>}
          <TaskFacts task={task} />
          <div className="actions">
            <ButtonLink to={`/tasks/${task.id}/edit`}>Edit task</ButtonLink>
            <DeleteTaskButton task={task} />
            <ButtonLink to="/tasks" variant="secondary">
              Back to tasks
            </ButtonLink>
          </div>
        </article>
      )}
    </TaskLoader>
  )
}
