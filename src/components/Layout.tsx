import { Link, Outlet, useLocation, useNavigate } from 'react-router'
import { useAuthStore } from '../stores/authStore'
import { useFilterStore } from '../stores/filterStore'
import { Button } from './Button'

// Shared by every page: React Router renders the current page in <Outlet />.
export function Layout() {
  // Pages can send a short message to the next page when they navigate.
  const location = useLocation()
  const notice: string | undefined = location.state?.notice

  const navigate = useNavigate()
  const session = useAuthStore((store) => store.session)
  const endSession = useAuthStore((store) => store.endSession)
  const clearFilters = useFilterStore((store) => store.clearFilters)

  function handleLogout() {
    endSession()
    clearFilters()
    void navigate('/login', { state: { notice: 'You have logged out.' } })
  }

  return (
    <>
      <header className="site-header">
        <nav className="site-nav" aria-label="Main">
          <Link to="/" className="site-name">
            Personal Task Manager
          </Link>
          {session ? (
            <>
              <Link to="/tasks">Tasks</Link>
              <Link to="/tasks/new">Add task</Link>
              <Button variant="secondary" onClick={handleLogout}>
                Log out
              </Button>
            </>
          ) : (
            <Link to="/login">Log in</Link>
          )}
        </nav>
      </header>
      <main className="page">
        <div role="status">{notice && <p className="notice">{notice}</p>}</div>
        <Outlet />
      </main>
      <footer className="page">
        <p>This is a demo. Any changes you make are lost when you refresh the page.</p>
      </footer>
    </>
  )
}
