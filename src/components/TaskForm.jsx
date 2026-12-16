import { useState } from 'react'

function getInitialValues({ title = '', description = '', dueDate = '', priority = '' }) {
  return {
    title,
    description,
    dueDate: dueDate.slice(0, 10),
    priority,
  }
}

function TaskForm({
  id,
  title = '',
  description = '',
  dueDate = '',
  priority = '',
  onCreateTask,
  onUpdateTask,
  onCancel,
}) {
  const [values, setValues] = useState(() =>
    getInitialValues({ title, description, dueDate, priority }),
  )
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((currentValues) => ({ ...currentValues, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setIsSaving(true)

    try {
      if (id) {
        await onUpdateTask(id, values)
      } else {
        await onCreateTask(values)
      }
      if (!id) {
        setValues(getInitialValues({}))
      }
    } catch (requestError) {
      setError(requestError.message || 'Unable to save the task.')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>{id ? 'Edit task' : 'Add a task'}</h2>

      <label>
        Title
        <input
          name="title"
          type="text"
          value={values.title}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Description
        <textarea
          name="description"
          value={values.description}
          onChange={handleChange}
        />
      </label>

      <label>
        Due date
        <input
          name="dueDate"
          type="date"
          value={values.dueDate}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Priority
        <select
          name="priority"
          value={values.priority}
          onChange={handleChange}
          required
        >
          <option value="" disabled>Select priority</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </label>

      {error && <p role="alert">{error}</p>}

      <button type="submit" disabled={isSaving}>
        {isSaving ? 'Saving…' : id ? 'Save changes' : 'Add task'}
      </button>
      {onCancel && (
        <button type="button" onClick={onCancel} disabled={isSaving}>
          Cancel
        </button>
      )}
    </form>
  )
}

export default TaskForm
