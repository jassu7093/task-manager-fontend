import { useState } from 'react'
import { useAuth } from '../context/useAuth.js'

function Login() {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    try {
      await login({ email: email.trim(), password })
      window.location.href = '/dashboard'
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  return (
    <main className="auth-page">
      <h1>Welcome back</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="login-email">Email</label>
        <input id="login-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        <label htmlFor="login-password">Password</label>
        <input id="login-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
        <button type="submit">Log in</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <a href="/register">Create an account</a>
    </main>
  )
}

export default Login
