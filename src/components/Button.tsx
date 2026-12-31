import type { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  type?: 'button' | 'submit'
  disabled?: boolean
  onClick?: () => void
}

export function Button({ children, type = 'button', disabled = false, onClick }: ButtonProps) {
  return (
    <button type={type} className="button" disabled={disabled} onClick={onClick}>
      {children}
    </button>
  )
}
