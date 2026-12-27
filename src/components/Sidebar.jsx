
import { NavLink } from 'react-router-dom'

// Sidebar navigation component
function Sidebar() {
  return (
    <aside className="sidebar">

      {/* Sidebar heading */}
      <h3 className="sidebar-title">Menu</h3>

      {/* Navigation links */}
      <nav className="sidebar-links">

        <NavLink
          className="sidebar-link"
          to="/dashboard"
        >
          Dashboard
        </NavLink>

        <NavLink
          className="sidebar-link"
          to="/tasks"
        >
          My Tasks
        </NavLink>

      </nav>
    </aside>
  )
}

export default Sidebar
