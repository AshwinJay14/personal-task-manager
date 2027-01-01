import { useEffect } from 'react'

interface PageHeadingProps {
  children: string
  /** Browser tab name, if it should be different from the heading */
  tabTitle?: string
}

// Keeps the browser tab name in step with the page, because a single-page app
// never loads a new HTML file with its own title.
export function PageHeading({ children, tabTitle = children }: PageHeadingProps) {
  useEffect(() => {
    document.title = `${tabTitle} | Personal Task Manager`
  }, [tabTitle])

  return <h1>{children}</h1>
}
