import type { TaskFormValues } from '../types/task'

export const TITLE_MIN = 3
export const TITLE_MAX = 60
export const DESCRIPTION_MAX = 200

export type TaskFormErrors = Partial<Record<keyof TaskFormValues, string>>

/** Today's date as YYYY-MM-DD in the user's own time zone */
function getToday() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

function validateTitle(title: string) {
  const length = title.trim().length
  if (length === 0) return 'Enter a title.'
  if (length < TITLE_MIN) return `Title must be at least ${TITLE_MIN} characters.`
  if (length > TITLE_MAX) return `Title must be ${TITLE_MAX} characters or fewer.`
}

function validateDescription(description: string) {
  if (description.trim().length > DESCRIPTION_MAX) {
    return `Description must be ${DESCRIPTION_MAX} characters or fewer.`
  }
}

function validateDueDate(dueDate: string, originalDueDate: string) {
  if (!dueDate) return 'Choose a due date.'
  // An overdue task can keep its old date, so it can still be edited.
  if (dueDate < getToday() && dueDate !== originalDueDate) return 'Due date cannot be in the past.'
}

/** Returns one message per invalid field, or an empty object if all is well */
export function validateTask(values: TaskFormValues, originalDueDate = ''): TaskFormErrors {
  const errors: TaskFormErrors = {}

  const title = validateTitle(values.title)
  if (title) errors.title = title

  const description = validateDescription(values.description)
  if (description) errors.description = description

  const dueDate = validateDueDate(values.dueDate, originalDueDate)
  if (dueDate) errors.dueDate = dueDate

  return errors
}
