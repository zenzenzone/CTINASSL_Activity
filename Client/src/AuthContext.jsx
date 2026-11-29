import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

// TEMPORARY: accounts live in this browser's localStorage so the UI works now.
// When the Express + MongoDB server is ready, replace signup/login below with
// fetch calls to POST /api/auth/register and POST /api/auth/login (JWT + bcrypt).

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // ignore storage errors
  }
}

async function hash(text) {
  if (!window.crypto?.subtle) return text
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('')
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => read('gamehub-user', null))

  function startSession(u) {
    const session = { name: u.name, email: u.email }
    setUser(session)
    save('gamehub-user', session)
  }

  async function signup({ name, email, password }) {
    const users = read('gamehub-users', [])
    const mail = email.trim().toLowerCase()
    if (users.some((u) => u.email === mail)) {
      return { ok: false, error: 'That email is already registered.' }
    }
    const newUser = { name: name.trim(), email: mail, password: await hash(password) }
    save('gamehub-users', [...users, newUser])
    startSession(newUser)
    return { ok: true }
  }

  async function login({ email, password }) {
    const users = read('gamehub-users', [])
    const mail = email.trim().toLowerCase()
    const found = users.find((u) => u.email === mail)
    if (!found || found.password !== (await hash(password))) {
      return { ok: false, error: 'Wrong email or password.' }
    }
    startSession(found)
    return { ok: true }
  }

  function logout() {
    setUser(null)
    try {
      localStorage.removeItem('gamehub-user')
    } catch {
      // ignore storage errors
    }
  }

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext)
}
