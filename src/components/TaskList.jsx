import TaskCard from './TaskCard.jsx'

function TaskList({ tasks, onStatusChange, onPriorityChange, onDelete }) {
  if (!tasks.length) return <p className="task-list__empty">No tasks match your filters.</p>

  return (
    <section className="task-list" aria-label="Tasks">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onStatusChange={onStatusChange}
          onPriorityChange={onPriorityChange}
          onDelete={onDelete}
        />
      ))}
    </section>
  )
}

export default TaskList
