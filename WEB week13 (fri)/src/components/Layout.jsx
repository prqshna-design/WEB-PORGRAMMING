
import { NavLink, Outlet } from 'react-router-dom'

function Layout() {
  return (
    <div className="app">
      <nav className="navbar">
        <NavLink to="/" className="logo">
          My Portfolio.
        </NavLink>

        <div className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>

          <NavLink to="/about">
            About
          </NavLink>

          <NavLink to="/projects">
            Projects
          </NavLink>

          <NavLink to="/contact">
            Contact
          </NavLink>
        </div>
      </nav>

      <main className="main-content">
        <Outlet />
      </main>

      <footer className="footer">
        <p>© 2026 My Portfolio. Built with React.</p>
      </footer>
    </div>
  )
}

export default Layout
