import { ButtonLink } from '../components/ButtonLink'

export function NotFoundPage() {
  return (
    <>
      <h1>Page not found</h1>
      <p>Sorry, that page does not exist.</p>
      <ButtonLink to="/">Go back home</ButtonLink>
    </>
  )
}
