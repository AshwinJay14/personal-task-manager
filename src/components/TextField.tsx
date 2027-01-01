import { useId } from 'react'

interface TextFieldProps {
  label: string
  value: string
  onChange: (value: string) => void
  onBlur?: () => void
  type?: 'text' | 'email' | 'password' | 'search' | 'date' | 'textarea'
  required?: boolean
  /** Tells browsers and password managers what to fill in */
  autoComplete?: string
  error?: string
}

export function TextField({
  label,
  value,
  onChange,
  onBlur,
  type = 'text',
  required = false,
  autoComplete,
  error,
}: TextFieldProps) {
  const id = useId()
  const errorId = `${id}-error`

  const sharedProps = {
    id,
    value,
    onBlur,
    autoComplete,
    'aria-required': required,
    'aria-invalid': Boolean(error),
    // Links the message to the input so screen readers read them together.
    'aria-describedby': error ? errorId : undefined,
  }

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {type === 'textarea' ? (
        <textarea {...sharedProps} rows={4} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <input {...sharedProps} type={type} onChange={(event) => onChange(event.target.value)} />
      )}
      {error && (
        <p id={errorId} className="field-error">
          {error}
        </p>
      )}
    </div>
  )
}
