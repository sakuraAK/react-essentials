import { useState } from 'react'
import TaskForm from './TaskForm'

function formatDueDate(dueDate) {
  const date = new Date(`${dueDate.slice(0, 10)}T00:00:00`)
  if (Number.isNaN(date.getTime())) {
    return dueDate || 'No due date'
  }

  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}

function TaskList({
  tasks,
  onUpdateTask,
  onToggleComplete,
  onDeleteTask,
}) {
  const [editingTaskId, setEditingTaskId] = useState(null)

  async function handleUpdateTask(id, values) {
    const updatedTask = await onUpdateTask(id, values)
    setEditingTaskId(null)
    return updatedTask
  }

  if (tasks.length === 0) {
    return <p className="empty-tasks">No tasks yet. Add one above.</p>
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => {
        const isEditing = editingTaskId === task.id
        const isCompleted = Boolean(task.completed)
        const priority = task.priority?.toLowerCase() || 'none'

        return (
          <li
            className={`task-row task-row--${priority}${isCompleted ? ' is-completed' : ''}`}
            key={task.id}
          >
            <time className="task-due" dateTime={task.dueDate}>
              {formatDueDate(task.dueDate)}
            </time>
            <div className="task-content">
              <span className="task-title">{task.title}</span>
              {task.priority && (
                <span className={`task-priority task-priority--${priority}`}>
                  {task.priority}
                </span>
              )}
            </div>

            <div className="task-actions">
              <button
                className="task-action"
                type="button"
                aria-label={`Edit ${task.title}`}
                aria-expanded={isEditing}
                title="Edit task"
                onClick={() =>
                  setEditingTaskId(isEditing ? null : task.id)
                }
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m16 4 4 4L9 19l-5 1 1-5L16 4Z" />
                  <path d="m14 6 4 4" />
                </svg>
              </button>
              <button
                className="task-action task-action--complete"
                type="button"
                aria-label={
                  isCompleted
                    ? `Mark ${task.title} incomplete`
                    : `Mark ${task.title} complete`
                }
                aria-pressed={isCompleted}
                title={isCompleted ? 'Mark incomplete' : 'Mark complete'}
                onClick={() => onToggleComplete(task.id, !isCompleted)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m5 12 4 4L19 6" />
                </svg>
              </button>
              <button
                className="task-action task-action--delete"
                type="button"
                aria-label={`Delete ${task.title}`}
                title="Delete task"
                onClick={() => onDeleteTask(task.id)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 7h16" />
                  <path d="M10 11v6M14 11v6" />
                  <path d="m5 7 1 14h12l1-14M9 7V4h6v3" />
                </svg>
              </button>
            </div>

            {isEditing && (
              <div className="task-edit-form">
                <TaskForm
                  {...task}
                  onUpdateTask={handleUpdateTask}
                  onCancel={() => setEditingTaskId(null)}
                />
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export default TaskList
