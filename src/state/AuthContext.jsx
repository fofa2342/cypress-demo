import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)

const STORAGE_KEY = 'quickcart.auth'

const VALID_USER = {
  email: 'demo@quickcart.com',
  password: 'demo1234'
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : null
    } catch {
      return null
    }
  })

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    } else {
      localStorage.removeItem(STORAGE_KEY)
    }
  }, [user])

  function login({ email, password }) {
    return new Promise((resolve) => {
      // Simulate a small async login
      setTimeout(() => {
        if (
          email.trim().toLowerCase() === VALID_USER.email &&
          password === VALID_USER.password
        ) {
          setUser({ email: VALID_USER.email, name: 'Demo User' })
          resolve({ ok: true })
        } else {
          resolve({ ok: false, error: 'Invalid email or password' })
        }
      }, 200)
    })
  }

  function logout() {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
