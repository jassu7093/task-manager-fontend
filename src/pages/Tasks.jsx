import { useEffect, useState } from 'react'
import FilterBar from '../components/FilterBar.jsx'
import Navbar from '../components/Navbar.jsx'
import SearchBar from '../components/SearchBar.jsx'
import TaskForm from '../components/TaskForm.jsx'
import TaskList from '../components/TaskList.jsx'
import { changeTaskPriority, changeTaskStatus, createTask, deleteTask, getTasks } from '../services/api.js'
import { useAuth } from '../context/useAuth.js'

function Tasks() {
  const { user, logout } = useAuth()
  const [tasks, setTasks] = useState([])
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const [priority, setPriority] = useState('all')
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    getTasks({ keyword: query, status, priority })
      .then((result) => {
        if (active) {
          setError('')
          setTasks(Array.isArray(result) ? result : [])
        }
      })
      .catch((requestError) => {
        if (active) setError(requestError.message)
      })
    return () => { active = false }
  }, [query, status, priority])

  async function handleCreate(taskDetails) {
    try {
      const task = await createTask(taskDetails)
      setTasks((currentTasks) => [...currentTasks, task])
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  async function handleStatusChange(id, nextStatus) {
    try {
      const updatedTask = await changeTaskStatus(id, nextStatus)
      setTasks((currentTasks) => currentTasks.map((item) => item.id === id ? updatedTask : item))
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  async function handlePriorityChange(id, nextPriority) {
    try {
      const updatedTask = await changeTaskPriority(id, nextPriority)
      setTasks((currentTasks) => currentTasks.map((item) => item.id === id ? updatedTask : item))
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  async function handleDelete(id) {
    try {
      await deleteTask(id)
      setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id))
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  return (
    <>
      <Navbar user={user} onLogout={logout} />
      <main className="tasks-page">
        <a href="/dashboard">Back to dashboard</a>
        <h1>Tasks</h1>
        <TaskForm onSubmit={handleCreate} />
        <div className="task-controls">
          <SearchBar value={query} onChange={setQuery} />
          <FilterBar
            status={status}
            priority={priority}
            onStatusChange={setStatus}
            onPriorityChange={setPriority}
          />
        </div>
        {error && <p role="alert">{error}</p>}
        <TaskList
          tasks={tasks}
          onStatusChange={handleStatusChange}
          onPriorityChange={handlePriorityChange}
          onDelete={handleDelete}
        />
      </main>
    </>
  )
}

export default Tasks
