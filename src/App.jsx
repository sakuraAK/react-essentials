import { useEffect, useState } from 'react'
import {
  createTask,
  deleteTask,
  getTasks,
  setTaskCompleted,
  updateTask,
} from './taskApi'
import Header from './components/Header'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'

function App() {
  const [tasks, setTasks] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isActive = true

    async function loadTasks() {
      try {
        const loadedTasks = await getTasks()
        if (isActive) {
          setTasks(loadedTasks)
        }
      } catch (requestError) {
        if (isActive) {
          setError(requestError.message || 'Unable to load tasks.')
        }
      } finally {
        if (isActive) {
          setIsLoading(false)
        }
      }
    }

    loadTasks()
    return () => {
      isActive = false
    }
  }, [])

  async function handleCreateTask(task) {
    const savedTask = await createTask(task)
    setTasks((currentTasks) => [...currentTasks, savedTask])
    setError('')
    return savedTask
  }

  async function handleUpdateTask(id, task) {
    const savedTask = await updateTask(id, task)
    setTasks((currentTasks) =>
      currentTasks.map((currentTask) =>
        currentTask.id === id ? savedTask : currentTask,
      ),
    )
    setError('')
    return savedTask
  }

  async function handleToggleComplete(id, completed) {
    try {
      const updatedTask = await setTaskCompleted(id, completed)
      setTasks((currentTasks) =>
        currentTasks.map((task) => (task.id === id ? updatedTask : task)),
      )
      setError('')
    } catch (requestError) {
      setError(requestError.message || 'Unable to update task status.')
    }
  }

  async function handleDeleteTask(id) {
    try {
      await deleteTask(id)
      setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id))
      setError('')
    } catch (requestError) {
      setError(requestError.message || 'Unable to delete task.')
    }
  }

  return (
    <main>
      <Header />
      <section id="core-concepts">
        {error && <p role="alert">{error}</p>}
        {isLoading ? (
          <p>Loading tasks…</p>
        ) : (
          <>
            <TaskForm onCreateTask={handleCreateTask} />
            <TaskList
              tasks={tasks}
              onUpdateTask={handleUpdateTask}
              onToggleComplete={handleToggleComplete}
              onDeleteTask={handleDeleteTask}
            />
          </>
        )}
      </section>
    </main>
  )
}

export default App;