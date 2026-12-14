import { useState } from 'react'
import { useAuth } from '../context/useAuth.js'

function Register() {
  const { register } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    try {
      await register({ fullName: name.trim(), email: email.trim(), password })
      window.location.href = '/dashboard'
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  return (
    <main className="auth-page">
      <h1>Create your account</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="register-name">Full name</label>
        <input id="register-name" value={name} onChange={(event) => setName(event.target.value)} required />
        <label htmlFor="register-email">Email</label>
        <input id="register-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        <label htmlFor="register-password">Password</label>
        <input id="register-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
        <button type="submit">Register</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <a href="/login">Already have an account?</a>
    </main>
  )
}

export default Register
