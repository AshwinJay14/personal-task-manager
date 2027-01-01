import { Navigate, useLocation } from 'react-router'
import { LoginForm } from '../components/LoginForm'
import { PageHeading } from '../components/PageHeading'
import { demoAccount } from '../services/authService'
import { useAuthStore } from '../stores/authStore'

export function LoginPage() {
  const session = useAuthStore((store) => store.session)

  // Set by ProtectedRoute when it sends someone here.
  const location = useLocation()
  const from: string = location.state?.from ?? '/tasks'

  // Runs after a successful login, and if a logged-in user opens this page.
  if (session) return <Navigate to={from} replace />

  return (
    <>
      <PageHeading>Log in</PageHeading>
      <p>
        This is a demo, so use the email <strong>{demoAccount.email}</strong> and the password{' '}
        <strong>{demoAccount.password}</strong>. Please do not enter a real password.
      </p>
      <LoginForm />
    </>
  )
}
