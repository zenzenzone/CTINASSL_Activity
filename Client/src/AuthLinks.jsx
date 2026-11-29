import { Link } from 'react-router-dom'
import { useAuth } from './AuthContext.jsx'

function AuthLinks() {
  const { user, logout } = useAuth()

  if (user) {
    return (
      <div className="auth-links">
        <span>Hi, {user.name.split(' ')[0]}</span>
        <button onClick={logout}>Logout</button>
      </div>
    )
  }

  return (
    <div className="auth-links">
      <Link to="/login">Login</Link>
      <Link to="/signup" className="auth-signup">Sign up</Link>
    </div>
  )
}

export default AuthLinks
