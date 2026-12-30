import type { ReactNode } from 'react'
import { Link } from 'react-router'

interface ButtonLinkProps {
  children: ReactNode
  to: string
}

// Looks like a button but moves to another page, so it renders a link.
export function ButtonLink({ children, to }: ButtonLinkProps) {
  return (
    <Link className="button" to={to}>
      {children}
    </Link>
  )
}
