import { Link, Outlet } from 'react-router'

// Shared by every page: React Router renders the current page in <Outlet />.
export function Layout() {
  return (
    <>
      <header className="site-header">
        <nav aria-label="Main">
          <Link to="/">Personal Task Manager</Link>
        </nav>
      </header>
      <main className="page">
        <Outlet />
      </main>
    </>
  )
}
