import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuthStore } from '../stores/authStore'

// Wraps the routes that need a login. This only hides pages in the browser: a
// real app must also check the token on the server before sending any data.
export function ProtectedRoute() {
  const session = useAuthStore((store) => store.session)
  const location = useLocation()

  if (!session) {
    // "from" lets the login page send the user back to the page they wanted.
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}
