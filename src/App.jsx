import { useEffect, useState, useReducer } from 'react'
import {
  createTask,
  deleteTask,
  getTasks,
  toggleTaskCompleted,
  updateTask,
} from './taskApi'
import { loadQuoteOfTheDay } from './externalDataApi'
import Header from './components/Header'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import TaskStats from './components/TaskStats'

const initialState = {
  tasks: [],
  isLoading: true,
  error: '',
  quoteOfTheDay: null,
};


function appReducer(state, action) {
  switch (action.type) {
      case 'tasks/loaded':
        return {
          ...state,
          tasks: action.tasks,
          isLoading: false,
          error: '',
        }
      case 'tasks/loadFailed':
        return {
          ...state,
          isLoading: false,
          error: action.error,
        }
      case 'tasks/created':
        return {
          ...state,
          tasks: [...state.tasks, action.task],
          error: '',
        }
      case 'tasks/updated':
        return {
          ...state,
          tasks: state.tasks.map((task) => task.id === action.task.id ? action.task : task),
          error: '',
        }
      case 'tasks/deleted':
        return {
          ...state,
          tasks: state.tasks.filter(task => task.id !== action.id),
          error: '',
        }
      case 'tasks/error/cleared':
        return {
          ...state,
          error: '',
        }
      case 'tasks/error/occured':
        return {
          ...state,
          error: action.error
        }
      case 'quote/loaded':
        return {
          ...state,
          quoteOfTheDay: action.quote,
          error: ''
        }
      case 'quote/loadFailed':
        return {
          ...state,
          quoteOfTheDay: null,
          error: action.error,
        }
      default: 
        throw new Error(`Unknown action type ${action.type}`);

  }
}



function App() {

  const [state, dispatch] = useReducer(appReducer, initialState);
  const [activeView, setActiveView] = useState('task-form')

  useEffect(() => {
    let isActive = true;

    async function loadTasks() {
      try {
        const loadedTasks = await getTasks();
        if (isActive) {
          dispatch({type: 'tasks/loaded', tasks: loadedTasks});
        }
      } catch (requestError) {
        if (isActive) {
          dispatch({type: 'tasks/loadFailed', error: requestError.message || 'Unable to load tasks.'});
        }
      } 
    }

    async function loadQuote() {
      try {
        const result = await loadQuoteOfTheDay()
        if (isActive) {
          if (result.error) {
            dispatch({ type: 'quote/loadFailed', error: result.error })
          } else {
            dispatch({ type: 'quote/loaded', quote: result })
          }
        }
      } catch (requestError) {
        if (isActive) {
          dispatch({
            type: 'quote/loadFailed',
            error: requestError.message || 'Unable to load quote.',
          })
        }
      }
    }

    loadTasks();
    loadQuote();
    return () => {
      isActive = false
    }
  }, []);

  async function handleCreateTask(task) {
    try {
      const savedTask = await createTask(task);
      dispatch({type: 'tasks/created', task: savedTask})
      return savedTask;
    }
    catch(requestError) {
      dispatch({type: 'tasks/error/occured', error: requestError.message || 'Unable to create new task.'});
    }
    
  }

  async function handleUpdateTask(id, task) {
    try {
      const savedTask = await updateTask(id, task);
      dispatch({ type: 'tasks/updated', task: savedTask });
      return savedTask;
    }
    catch (requestError) {
      dispatch({ type: 'tasks/error/occured', error: requestError.message || 'Unable to update the task.' });
    }

  }

  async function handleToggleComplete(id, completed) {
    try {
      const updatedTask = await toggleTaskCompleted(id, completed);
      dispatch({ type: 'tasks/updated', task: updatedTask });
    } catch (requestError) {
      dispatch({ type: 'tasks/error/occured', error: requestError.message || 'Unable to update task status.' });
    }
  }

  async function handleDeleteTask(id) {
    try {
      await deleteTask(id);
      dispatch({ type: 'tasks/deleted', id: id });
    } catch (requestError) {
      dispatch({ type: 'tasks/error/occured', error: requestError.message || 'Unable to delete task.' });
    }
  }

  return (
    <main>
      <Header quoteOfTheDay={state.quoteOfTheDay} />
      <div className="app-layout">
        <nav className="left-nav" aria-label="Task views">
          <a
            href="#task-form"
            className={activeView === 'task-form' ? 'active' : ''}
            aria-current={activeView === 'task-form' ? 'page' : undefined}
            onClick={(event) => {
              event.preventDefault()
              setActiveView('task-form')
            }}
          >
            Task Form
          </a>
          <a
            href="#task-list"
            className={activeView === 'task-list' ? 'active' : ''}
            aria-current={activeView === 'task-list' ? 'page' : undefined}
            onClick={(event) => {
              event.preventDefault()
              setActiveView('task-list')
            }}
          >
            Task List
          </a>
          <a
            href="#task-stats"
            className={activeView === 'task-stats' ? 'active' : ''}
            aria-current={activeView === 'task-stats' ? 'page' : undefined}
            onClick={(event) => {
              event.preventDefault()
              setActiveView('task-stats')
            }}
          >
            Task Stats
          </a>
        </nav>

        <section id="core-concepts">
          {state.error && <p role="alert">{state.error}</p>}
          {state.isLoading ? (
            <p>Loading tasks…</p>
          ) : (
            <>
              {activeView === 'task-form' && (
                <TaskForm onCreateTask={handleCreateTask} />
              )}
              {activeView === 'task-list' && (
                <TaskList
                  tasks={state.tasks}
                  onUpdateTask={handleUpdateTask}
                  onToggleComplete={handleToggleComplete}
                  onDeleteTask={handleDeleteTask}
                />
              )}
              {activeView === 'task-stats' && (
                <TaskStats tasks={state.tasks} />
              )}
            </>
          )}
        </section>
      </div>
    </main>
  )
}

export default App;