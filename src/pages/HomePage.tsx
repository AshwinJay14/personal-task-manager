import { ButtonLink } from '../components/ButtonLink'
import { PageHeading } from '../components/PageHeading'

export function HomePage() {
  return (
    <>
      <PageHeading tabTitle="Home">Personal Task Manager</PageHeading>
      <p>Keep track of what you need to do and when it is due.</p>
      <ButtonLink to="/tasks">View tasks</ButtonLink>
    </>
  )
}
