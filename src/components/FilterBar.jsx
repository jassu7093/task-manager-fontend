function FilterBar({ status, priority, onStatusChange, onPriorityChange }) {
  return (
    <div className="filter-bar">
      <label htmlFor="task-status-filter">Status</label>
      <select id="task-status-filter" value={status} onChange={(event) => onStatusChange(event.target.value)}>
        <option value="all">All tasks</option>
        <option value="TODO">To do</option>
        <option value="IN_PROGRESS">In progress</option>
        <option value="DONE">Done</option>
      </select>
      <label htmlFor="task-priority-filter">Priority</label>
      <select id="task-priority-filter" value={priority} onChange={(event) => onPriorityChange(event.target.value)}>
        <option value="all">All priorities</option>
        <option value="LOW">Low</option>
        <option value="MEDIUM">Medium</option>
        <option value="HIGH">High</option>
      </select>
    </div>
  )
}

export default FilterBar
