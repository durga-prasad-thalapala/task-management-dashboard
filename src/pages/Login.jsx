import {useState} from 'react'
import { useContext } from 'react'
import { AuthContext } from '../context/authContext.js'
import { useNavigate } from 'react-router-dom'




function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const { login } = useContext(AuthContext)

  const navigate = useNavigate()

const handleSubmit = (e) => {
  e.preventDefault()

  const isLoggedIn = login(username, password)

  if (isLoggedIn) {
    navigate('/dashboard')
  } else {
    alert('Invalid username or password')
  }
}



  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Task Management Dashboard</h1>
        <p>Login to manage your tasks</p>

        <form onSubmit={handleSubmit}>
          <div>
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div>
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  )
}

export default Login