import { useState } from 'react'

function TaskForm({ onSubmit }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState('TODO')
  const [priority, setPriority] = useState('HIGH')
  const [dueDate, setDueDate] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const trimmedTitle = title.trim()
    if (!trimmedTitle) return
    onSubmit({ title: trimmedTitle, description, status, priority, dueDate: dueDate || null })
    setTitle('')
    setDescription('')
    setStatus('TODO')
    setPriority('HIGH')
    setDueDate('')
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label htmlFor="new-task">Add a task</label>
      <input
        id="new-task"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="What needs doing?"
      />
      <textarea value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Description (optional)" />
      <select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Task status">
        <option value="TODO">To do</option>
        <option value="IN_PROGRESS">In progress</option>
        <option value="DONE">Done</option>
      </select>
      <select value={priority} onChange={(event) => setPriority(event.target.value)} aria-label="Task priority">
        <option value="LOW">Low priority</option>
        <option value="MEDIUM">Medium priority</option>
        <option value="HIGH">High priority</option>
      </select>
      <input type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} aria-label="Due date" />
      <button type="submit">Add task</button>
    </form>
  )
}

export default TaskForm
