function TaskStats({ tasks }) {
  const total = tasks.length
  const completed = tasks.filter((task) => task.completed).length
  const remaining = total - completed

  return (
    <div className="task-stats" aria-label="Task statistics">
      <div className="task-stat">
        <strong>{total}</strong>
        <span>Total</span>
      </div>
      <div className="task-stat">
        <strong>{completed}</strong>
        <span>Completed</span>
      </div>
      <div className="task-stat">
        <strong>{remaining}</strong>
        <span>Remaining</span>
      </div>
    </div>
  )
}

export default TaskStats
