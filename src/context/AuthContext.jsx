import { useEffect, useState } from 'react'
import { AuthContext } from './authContext.js'
import { clearToken, getStoredUser, hasToken, loginUser, logoutUser, registerUser } from '../services/api.js'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => hasToken() ? getStoredUser() || { authenticated: true } : null)

  useEffect(() => {
    function handleUnauthorized() {
      setUser(null)
    }

    window.addEventListener('task-manager:unauthorized', handleUnauthorized)
    return () => window.removeEventListener('task-manager:unauthorized', handleUnauthorized)
  }, [])

  async function login(credentials) {
    const result = await loginUser(credentials)
    setUser(result.user || { email: credentials.email })
  }

  async function register(credentials) {
    const result = await registerUser(credentials)
    if (result.token) {
      setUser(result.user || { email: credentials.email, fullName: credentials.fullName })
    } else {
      await login({ email: credentials.email, password: credentials.password })
    }
  }

  async function logout() {
    try {
      await logoutUser()
    } catch {
      clearToken()
    }
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>
}
