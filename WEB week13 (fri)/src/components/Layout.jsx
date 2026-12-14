
import { NavLink, Outlet } from 'react-router-dom'

function Layout() {
  return (
    <>
      <nav>
        <h2>My Portfolio</h2>

        <div>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>
      </nav>

      <main>
        <Outlet />
      </main>

      <footer>
        <p>© 2026 My Portfolio</p>
      </footer>
    </>
  )
}

export default Layout
