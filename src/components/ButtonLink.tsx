import type { ReactNode } from 'react'
import { Link } from 'react-router'

interface ButtonLinkProps {
  children: ReactNode
  to: string
  variant?: 'primary' | 'secondary'
}

// Looks like a button but moves to another page, so it renders a link.
export function ButtonLink({ children, to, variant = 'primary' }: ButtonLinkProps) {
  return (
    <Link className={`button button-${variant}`} to={to}>
      {children}
    </Link>
  )
}
