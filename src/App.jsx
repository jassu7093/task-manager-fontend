import { AuthProvider } from './context/AuthContext.jsx'
import { useAuth } from './context/useAuth.js'
import Dashboard from './pages/Dashboard.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Tasks from './pages/Tasks.jsx'
import './App.css'

function AppContent() {
  const { user } = useAuth()
  const path = window.location.pathname

  if (!user) {
    return path === '/register'
      ? <Register />
      : <Login />
  }

  return path === '/dashboard/tasks'
    ? <Tasks />
    : <Dashboard />
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App
