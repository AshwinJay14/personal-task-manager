import { useState } from 'react'
import { useNavigate } from 'react-router'
import { deleteTask } from '../services/taskService'
import type { Task } from '../types/task'
import { Button } from './Button'
import { ConfirmDialog } from './ConfirmDialog'

interface DeleteTaskButtonProps {
  task: Task
}

export function DeleteTaskButton({ task }: DeleteTaskButtonProps) {
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [deleteFailed, setDeleteFailed] = useState(false)

  function openDialog() {
    setDeleteFailed(false)
    setIsOpen(true)
  }

  async function handleConfirm() {
    setIsDeleting(true)
    setDeleteFailed(false)
    try {
      await deleteTask(task.id)
      await navigate('/tasks', { replace: true, state: { notice: 'Task deleted.' } })
    } catch (error) {
      console.error(error)
      setDeleteFailed(true)
      setIsDeleting(false)
    }
  }

  return (
    <>
      <Button variant="danger" onClick={openDialog}>
        Delete task
      </Button>
      <ConfirmDialog
        isOpen={isOpen}
        title="Delete this task?"
        message={`"${task.title}" will be removed from your tasks.`}
        confirmLabel={isDeleting ? 'Deleting…' : 'Yes, delete'}
        isBusy={isDeleting}
        error={deleteFailed ? 'Sorry, this task could not be deleted. Please try again.' : undefined}
        onConfirm={handleConfirm}
        onCancel={() => setIsOpen(false)}
      />
    </>
  )
}
