function TaskCard({ task, onStatusChange, onPriorityChange, onDelete }) {
  const isCompleted = task.status === 'DONE'

  return (
    <article className={`task-card${isCompleted ? ' task-card--completed' : ''}`}>
      <label>
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={(event) => onStatusChange(task.id, event.target.checked ? 'DONE' : 'TODO')}
        />
        <span>{task.title}</span>
      </label>
      <p>{task.description}</p>
      <select value={task.status || 'TODO'} onChange={(event) => onStatusChange(task.id, event.target.value)} aria-label={`Status for ${task.title}`}>
        <option value="TODO">To do</option>
        <option value="IN_PROGRESS">In progress</option>
        <option value="DONE">Done</option>
      </select>
      <select value={task.priority || 'MEDIUM'} onChange={(event) => onPriorityChange(task.id, event.target.value)} aria-label={`Priority for ${task.title}`}>
        <option value="LOW">Low</option>
        <option value="MEDIUM">Medium</option>
        <option value="HIGH">High</option>
      </select>
      {task.dueDate && <time dateTime={task.dueDate}>Due {task.dueDate}</time>}
      <button type="button" onClick={() => onDelete(task.id)} aria-label={`Delete ${task.title}`}>
        Delete
      </button>
    </article>
  )
}

export default TaskCard
