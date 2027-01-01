import { useNavigate } from 'react-router'
import { PageHeading } from '../components/PageHeading'
import { TaskForm } from '../components/TaskForm'
import { TaskLoader } from '../components/TaskLoader'
import { updateTask } from '../services/taskService'
import type { TaskFormValues } from '../types/task'

export function EditTaskPage() {
  const navigate = useNavigate()

  async function handleSubmit(id: string, values: TaskFormValues) {
    await updateTask(id, values)
    await navigate(`/tasks/${id}`, { replace: true, state: { notice: 'Task updated.' } })
  }

  return (
    <TaskLoader>
      {({ id, ...currentValues }) => (
        <>
          <PageHeading>Edit task</PageHeading>
          <TaskForm
            initialValues={currentValues}
            submitLabel="Save changes"
            cancelTo={`/tasks/${id}`}
            onSubmit={(values) => handleSubmit(id, values)}
          />
        </>
      )}
    </TaskLoader>
  )
}
