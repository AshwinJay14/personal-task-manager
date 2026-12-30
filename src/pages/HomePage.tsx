import { ButtonLink } from '../components/ButtonLink'

export function HomePage() {
  return (
    <>
      <h1>Personal Task Manager</h1>
      <p>Keep track of what you need to do and when it is due.</p>
      <ButtonLink to="/tasks">View tasks</ButtonLink>
    </>
  )
}
