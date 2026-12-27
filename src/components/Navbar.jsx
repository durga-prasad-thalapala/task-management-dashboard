
import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/authContext.js'

// Navbar component
function Navbar() {

  // Get logged-in user and logout function
  const { user, logout } = useContext(AuthContext)

  // Navigation hook
  const navigate = useNavigate()

  // Handle logout
  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="navbar">

      {/* Application title */}
      <h2 className="navbar-title">
        Task Management Dashboard
      </h2>

      {/* User information and logout button */}
      <div className="navbar-actions">

        <span>
          Welcome, {user?.username || 'Employee'}
        </span>

        <button onClick={handleLogout}>
          Logout
        </button>

      </div>

    </nav>
  )
}

export default Navbar
