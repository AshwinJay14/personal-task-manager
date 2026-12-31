import { useState, type FormEvent } from 'react'
import type { TaskFormValues } from '../types/task'
import { categoryOptions, priorityOptions, statusOptions } from '../utils/taskOptions'
import { validateTask } from '../utils/validateTask'
import { Button } from './Button'
import { ButtonLink } from './ButtonLink'
import { SelectField } from './SelectField'
import { TextField } from './TextField'

type TouchedFields = Partial<Record<keyof TaskFormValues, boolean>>

interface TaskFormProps {
  initialValues: TaskFormValues
  submitLabel: string
  cancelTo: string
  onSubmit: (values: TaskFormValues) => Promise<void>
}

export function TaskForm({ initialValues, submitLabel, cancelTo, onSubmit }: TaskFormProps) {
  const [values, setValues] = useState(initialValues)
  const [touched, setTouched] = useState<TouchedFields>({})
  const [isSaving, setIsSaving] = useState(false)
  const [saveFailed, setSaveFailed] = useState(false)

  const errors = validateTask(values, initialValues.dueDate)
  const isValid = Object.keys(errors).length === 0

  function update(changes: Partial<TaskFormValues>) {
    setValues((current) => ({ ...current, ...changes }))
  }

  function touch(field: keyof TaskFormValues) {
    setTouched((current) => ({ ...current, [field]: true }))
  }

  async function handleSubmit(event: FormEvent) {
    // Stops the browser from reloading the page.
    event.preventDefault()
    if (!isValid || isSaving) return

    setIsSaving(true)
    setSaveFailed(false)
    try {
      await onSubmit({
        ...values,
        title: values.title.trim(),
        description: values.description.trim(),
      })
    } catch (error) {
      console.error(error)
      setSaveFailed(true)
      setIsSaving(false)
    }
  }

  // An error only appears once the user has left that field.
  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <TextField
        label="Title (required)"
        value={values.title}
        required
        error={touched.title ? errors.title : undefined}
        onChange={(title) => update({ title })}
        onBlur={() => touch('title')}
      />
      <TextField
        label="Description"
        type="textarea"
        value={values.description}
        error={touched.description ? errors.description : undefined}
        onChange={(description) => update({ description })}
        onBlur={() => touch('description')}
      />
      <TextField
        label="Due date (required)"
        type="date"
        value={values.dueDate}
        required
        error={touched.dueDate ? errors.dueDate : undefined}
        onChange={(dueDate) => update({ dueDate })}
        onBlur={() => touch('dueDate')}
      />
      <SelectField
        label="Category"
        value={values.category}
        options={categoryOptions}
        onChange={(category) => update({ category })}
      />
      <SelectField
        label="Priority"
        value={values.priority}
        options={priorityOptions}
        onChange={(priority) => update({ priority })}
      />
      <SelectField
        label="Status"
        value={values.status}
        options={statusOptions}
        onChange={(status) => update({ status })}
      />

      {saveFailed && (
        <p className="field-error" role="alert">
          Sorry, your task could not be saved. Please try again.
        </p>
      )}

      <div className="actions">
        <Button type="submit" disabled={!isValid || isSaving}>
          {isSaving ? 'Saving…' : submitLabel}
        </Button>
        <ButtonLink to={cancelTo} variant="secondary">
          Cancel
        </ButtonLink>
      </div>
    </form>
  )
}
