import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <>
      <h1>Page not found</h1>
      <p>Sorry, that page does not exist.</p>
      <Link to="/">Go back home</Link>
    </>
  )
}
