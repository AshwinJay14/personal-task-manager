import { useEffect, useRef } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router'
import { useAuthStore } from '../stores/authStore'
import { useFilterStore } from '../stores/filterStore'
import { Button } from './Button'

// Shared by every page: React Router renders the current page in <Outlet />.
export function Layout() {
  // Pages can send a short message to the next page when they navigate.
  const location = useLocation()
  const notice: string | undefined = location.state?.notice

  const mainRef = useRef<HTMLElement>(null)
  const previousPath = useRef(location.pathname)

  // The browser does not reload between pages, so without this the keyboard
  // focus and scroll position would be left where they were on the last page.
  useEffect(() => {
    if (previousPath.current === location.pathname) return
    previousPath.current = location.pathname
    window.scrollTo(0, 0)
    mainRef.current?.focus({ preventScroll: true })
  }, [location.pathname])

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
      {/* A button, because HashRouter would read a "#main" link as a page. */}
      <button type="button" className="skip-button" onClick={() => mainRef.current?.focus()}>
        Skip to main content
      </button>
      <header className="site-header">
        <nav className="site-nav" aria-label="Main">
          <Link to="/" className="site-name">
            Personal Task Manager
          </Link>
          {session ? (
            <>
              {/* NavLink adds aria-current="page" to the link for this page. */}
              <NavLink to="/tasks" end>
                Tasks
              </NavLink>
              <NavLink to="/tasks/new">Add task</NavLink>
              <Button variant="secondary" onClick={handleLogout}>
                Log out
              </Button>
            </>
          ) : (
            <NavLink to="/login">Log in</NavLink>
          )}
        </nav>
      </header>
      {/* tabIndex -1 lets code move focus here without adding a Tab stop. */}
      <main ref={mainRef} className="page" tabIndex={-1}>
        <div role="status">{notice && <p className="notice">{notice}</p>}</div>
        <Outlet />
      </main>
      <footer className="page">
        <p>This is a demo. Any changes you make are lost when you refresh the page.</p>
      </footer>
    </>
  )
}
