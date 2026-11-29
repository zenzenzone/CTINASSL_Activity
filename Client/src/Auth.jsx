import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import './shop.css'
import { useAuth } from './AuthContext.jsx'
import ShopNavbar from './ShopNavbar.jsx'

function Auth({ mode }) {
  const isSignup = mode === 'signup'
  const { signup, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from || '/home'
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const password = f.get('password')

    if (isSignup && password.length < 8) return setError('Password must be at least 8 characters.')
    if (isSignup && password !== f.get('confirm')) return setError('Passwords do not match.')

    setBusy(true)
    const result = isSignup
      ? await signup({ name: f.get('name'), email: f.get('email'), password })
      : await login({ email: f.get('email'), password })
    setBusy(false)

    if (!result.ok) return setError(result.error)
    navigate(from)
  }

  return (
    <div className="shop-page">
      <ShopNavbar />

      <main className="shop-content auth-wrap">
        <form className="auth-card" onSubmit={handleSubmit}>
          <span className="auth-small">{isSignup ? 'NEW PLAYER' : 'WELCOME BACK'}</span>
          <h1>{isSignup ? 'CREATE ACCOUNT' : 'PLAYER LOGIN'}</h1>

          {isSignup && <input name="name" placeholder="Full name" required />}
          <input name="email" type="email" placeholder="Email address" required />
          <input name="password" type="password" placeholder="Password" required />
          {isSignup && <input name="confirm" type="password" placeholder="Confirm password" required />}

          {error && <p className="auth-error">{error}</p>}

          <button className="fx-btn" type="submit" disabled={busy}>
            {busy ? 'PLEASE WAIT...' : isSignup ? 'SIGN UP' : 'LOG IN'}
          </button>

          <p className="auth-switch">
            {isSignup ? 'Already have an account? ' : 'New here? '}
            <Link to={isSignup ? '/login' : '/signup'} state={location.state}>
              {isSignup ? 'Log in' : 'Create an account'}
            </Link>
          </p>
        </form>
      </main>
    </div>
  )
}

export default Auth
