import { ButtonLink } from '../components/ButtonLink'
import { PageHeading } from '../components/PageHeading'

export function NotFoundPage() {
  return (
    <>
      <PageHeading>Page not found</PageHeading>
      <p>Sorry, that page does not exist.</p>
      <ButtonLink to="/">Go back home</ButtonLink>
    </>
  )
}
