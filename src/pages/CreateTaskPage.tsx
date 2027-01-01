import { useNavigate } from 'react-router'
import { PageHeading } from '../components/PageHeading'
import { TaskForm } from '../components/TaskForm'
import { createTask } from '../services/taskService'
import type { TaskFormValues } from '../types/task'

const emptyTask: TaskFormValues = {
  title: '',
  description: '',
  category: 'Personal',
  priority: 'medium',
  status: 'todo',
  dueDate: '',
}

export function CreateTaskPage() {
  const navigate = useNavigate()

  async function handleSubmit(values: TaskFormValues) {
    const task = await createTask(values)
    // "replace" stops the back button from returning to the finished form.
    await navigate(`/tasks/${task.id}`, { replace: true, state: { notice: 'Task added.' } })
  }

  return (
    <>
      <PageHeading>Add a task</PageHeading>
      <TaskForm
        initialValues={emptyTask}
        submitLabel="Add task"
        cancelTo="/tasks"
        onSubmit={handleSubmit}
      />
    </>
  )
}
