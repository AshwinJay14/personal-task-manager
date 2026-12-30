import type { ReactNode } from 'react'

interface StatusMessageProps {
  kind: 'loading' | 'error' | 'empty'
  message: string
  /** Optional button or link that helps the user move on */
  action?: ReactNode
}

export function StatusMessage({ kind, message, action }: StatusMessageProps) {
  return (
    // "alert" makes screen readers announce errors straight away.
    <div className="status-message" role={kind === 'error' ? 'alert' : 'status'}>
      <p>{message}</p>
      {action}
    </div>
  )
}
