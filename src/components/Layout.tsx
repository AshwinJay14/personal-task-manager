import { Link, Outlet, useLocation } from 'react-router'

// Shared by every page: React Router renders the current page in <Outlet />.
export function Layout() {
  // Pages can send a short message to the next page when they navigate.
  const location = useLocation()
  const notice: string | undefined = location.state?.notice

  return (
    <>
      <header className="site-header">
        <nav className="site-nav" aria-label="Main">
          <Link to="/">Personal Task Manager</Link>
          <Link to="/tasks">Tasks</Link>
          <Link to="/tasks/new">Add task</Link>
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
