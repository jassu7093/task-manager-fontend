const configuredApiUrl = import.meta.env.VITE_API_URL?.trim()
const API_URL = configuredApiUrl ? configuredApiUrl.replace(/\/$/, '') : '/api'
const TOKEN_KEY = 'task-manager.token'
const USER_KEY = 'task-manager.user'

console.log("Configured API URL:", configuredApiUrl);
function readStorage(key) {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    return undefined
  }
}

function removeStorage(key) {
  try {
    window.localStorage.removeItem(key)
  } catch {
    return undefined
  }
}

function notifyUnauthorized() {
  window.dispatchEvent(new Event('task-manager:unauthorized'))
}

async function request(path, options = {}) {
  const token = readStorage(TOKEN_KEY)
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })

  const body = await response.json().catch(() => null)
  if (!response.ok) {
    if (response.status === 401) {
      clearToken()
      notifyUnauthorized()
    }
    throw new Error(body?.message || body?.error || `Request failed (${response.status})`)
  }
  return body
}

function unwrap(body, key) {
  return body?.[key] ?? body?.data ?? body
}

export async function registerUser(credentials) {
  const body = await request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(credentials),
  })
  const token = body?.token || body?.accessToken || body?.data?.token
  if (token) writeStorage(TOKEN_KEY, token)
  const user = body?.user || body?.data?.user || { fullName: credentials.fullName, email: credentials.email }
  writeStorage(USER_KEY, JSON.stringify(user))
  return { user, token }
}

export async function loginUser(credentials) {
  const body = await request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  })
  const token = body?.token || body?.accessToken || body?.data?.token
  if (token) writeStorage(TOKEN_KEY, token)
  const user = body?.user || body?.data?.user || { email: credentials.email }
  writeStorage(USER_KEY, JSON.stringify(user))
  return { user, token }
}

export function clearToken() {
  removeStorage(TOKEN_KEY)
  removeStorage(USER_KEY)
}

export function hasToken() {
  return Boolean(readStorage(TOKEN_KEY))
}

export function getStoredUser() {
  try {
    const storedUser = readStorage(USER_KEY)
    return storedUser ? JSON.parse(storedUser) : null
  } catch {
    return null
  }
}

export async function getTasks(filters = {}) {
  const params = new URLSearchParams()
  if (filters.keyword) params.set('keyword', filters.keyword)
  if (filters.status && filters.status !== 'all') params.set('status', filters.status)
  if (filters.priority && filters.priority !== 'all') params.set('priority', filters.priority)
  const query = params.toString()
  const body = await request(`/tasks${query ? `?${query}` : ''}`)
  return unwrap(body, 'tasks')
}

export async function getTask(id) {
  return unwrap(await request(`/tasks/${id}`), 'task')
}

export async function createTask(task) {
  return unwrap(await request('/tasks', {
    method: 'POST',
    body: JSON.stringify(task),
  }), 'task')
}

export async function updateTask(id, changes) {
  return unwrap(await request(`/tasks/${id}`, {
    method: 'PUT',
    body: JSON.stringify(changes),
  }), 'task')
}

export async function deleteTask(id) {
  await request(`/tasks/${id}`, { method: 'DELETE' })
}

export async function changeTaskStatus(id, status) {
  return unwrap(await request(`/tasks/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  }), 'task')
}

export async function changeTaskPriority(id, priority) {
  return unwrap(await request(`/tasks/${id}/priority`, {
    method: 'PATCH',
    body: JSON.stringify({ status: priority }),
  }), 'task')
}

export async function getDashboardStats() {
  return unwrap(await request('/tasks/dashboard'), 'stats')
}

export async function logoutUser() {
  if (hasToken()) await request('/auth/logout', { method: 'POST' })
  clearToken()
}
