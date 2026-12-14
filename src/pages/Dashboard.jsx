import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import { useAuth } from '../context/useAuth.js'
import { getDashboardStats, getTasks } from '../services/api.js'

function Dashboard() {
  const { user, logout } = useAuth()
  const [stats, setStats] = useState(null)
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    getDashboardStats().then(setStats).catch(() => setStats(null))
    getTasks().then((result) => setTasks(Array.isArray(result) ? result : [])).catch(() => setTasks([]))
  }, [])

  return (
    <>
      <Navbar user={user} onLogout={logout} />
      <main className="dashboard-page">
        <p className="eyebrow">Your workspace</p>
        <h1>Good to see you, {user?.fullName || user?.name || user?.email?.split('@')[0] || 'User'}</h1>
        <section className="dashboard-stats" aria-label="Task statistics">
          <StatCard label="Total tasks" value={stats?.totalTasks ?? 0} />
          <StatCard label="To do" value={stats?.todoTasks ?? 0} />
          <StatCard label="In progress" value={stats?.inProgressTasks ?? 0} />
          <StatCard label="Done" value={stats?.doneTasks ?? 0} />
          <StatCard label="High priority" value={stats?.highPriorityTasks ?? 0} />
        </section>
        <section className="dashboard-tasks" aria-labelledby="current-tasks-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Your workload</p>
              <h2 id="current-tasks-title">Current tasks</h2>
            </div>
            <a href="/dashboard/tasks">Manage all tasks</a>
          </div>
          {tasks.length ? (
            <div className="dashboard-task-list">
              {tasks.map((task) => <DashboardTask key={task.id} task={task} />)}
            </div>
          ) : (
            <p className="dashboard-empty">No tasks yet. Create your first task to get started.</p>
          )}
        </section>
        <a href="/dashboard/tasks">View tasks</a>
      </main>
    </>
  )
}

function DashboardTask({ task }) {
  return (
    <article className="dashboard-task">
      <div className="dashboard-task__main">
        <h3>{task.title}</h3>
        {task.description && <p>{task.description}</p>}
      </div>
      <span className={`task-badge task-badge--${String(task.status || 'TODO').toLowerCase()}`}>
        {formatTaskValue(task.status || 'TODO')}
      </span>
      <span className={`task-badge task-badge--${String(task.priority || 'MEDIUM').toLowerCase()}`}>
        {formatTaskValue(task.priority || 'MEDIUM')}
      </span>
      {task.dueDate && <time dateTime={task.dueDate}>Due {task.dueDate}</time>}
      {(task.createdAt || task.updatedAt) && (
        <time className="dashboard-task__time" dateTime={task.createdAt || task.updatedAt}>
          {task.updatedAt ? `Updated ${formatDateTime(task.updatedAt)}` : `Created ${formatDateTime(task.createdAt)}`}
        </time>
      )}
    </article>
  )
}

function formatTaskValue(value) {
  return value.replaceAll('_', ' ')
}

function formatDateTime(value) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })
}

function StatCard({ label, value }) {
  return (
    <article className="stat-card">
      <strong>{value}</strong>
      <span>{label}</span>
    </article>
  )
}

export default Dashboard
