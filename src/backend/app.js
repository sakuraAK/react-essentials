import cors from 'cors'
import express from 'express'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { randomUUID } from 'node:crypto'
import process from 'node:process'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const app = express()
const port = Number(process.env.PORT) || 3001
const dataFilePath = resolve(
  dirname(fileURLToPath(import.meta.url)),
  './data.json',
)

if (!existsSync(dataFilePath)) {
  writeFileSync(dataFilePath, '[]\n')
}

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) {
        callback(null, true)
        return
      }

      try {
        const { hostname, protocol } = new URL(origin)
        const isLocalhost =
          hostname === 'localhost' ||
          hostname === '127.0.0.1' ||
          hostname === '[::1]'

        callback(null, isLocalhost && ['http:', 'https:'].includes(protocol))
      } catch {
        callback(null, false)
      }
    },
  }),
)
app.use(express.json())

function readTasks() {
  const storedTasks = JSON.parse(readFileSync(dataFilePath, 'utf8'))
  if (!Array.isArray(storedTasks)) {
    throw new Error('data.json must contain a JSON array.')
  }
  return storedTasks;
}

function writeTasks(tasks) {
  writeFileSync(dataFilePath, `${JSON.stringify(tasks, null, 2)}\n`)
}

function getTaskFields(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { error: 'Request body must be a JSON object.' }
  }

  const { title, description, dueDate, priority, completed } = body
  if (typeof title !== 'string' || !title.trim()) {
    return { error: 'title must be a non-empty string.' }
  }
  if (typeof description !== 'string') {
    return { error: 'description must be a string.' }
  }
  if (typeof dueDate !== 'string' || !dueDate.trim()) {
    return { error: 'dueDate must be a non-empty string.' }
  }
  if (typeof priority !== 'string' || !priority.trim()) {
    return { error: 'priority must be a non-empty string.' }
  }
  if (completed !== undefined && typeof completed !== 'boolean') {
    return { error: 'completed must be a boolean.' }
  }

  return {
    task: {
      title: title.trim(),
      description,
      dueDate: dueDate.trim(),
      priority: priority.trim(),
      ...(completed === undefined ? {} : { completed }),
    },
  }
}

app.get('/api/quote-of-the-day', async (req, res) => {
  try {
    const response = await fetch('https://dummyjson.com/quotes/random')
    if (!response.ok) {
      res.status(502).json({ error: 'Unable to load quote of the day.' })
      return
    }

    const quote = await response.json()
    if (!quote.quote) {
      res.status(502).json({ error: 'Unable to load quote of the day.' })
      return
    }

    res.json({ text: quote.quote, author: quote.author || '' })
  } catch (error) {
    console.error(error)
    res.status(502).json({ error: 'Unable to load quote of the day.' })
  }
})

app.get('/api/tasks', (req, res) => {
  res.json(readTasks());
})

app.get('/api/tasks/:id', (req, res) => {
  const task = readTasks().find((item) => item.id === req.params.id)
  if (!task) {
    res.status(404).json({ error: 'Task not found.' });
    return;
  }
  res.json(task);
})

app.post('/api/tasks', (req, res) => {
  const result = getTaskFields(req.body);
  if (result.error) {
    res.status(400).json({ error: result.error });
    return;
  }

  const tasks = readTasks();
  const task = {
    id: randomUUID(),
    ...result.task,
    completed: result.task.completed ?? false,
  }
  tasks.push(task);
  writeTasks(tasks);
  res.status(201).json(task);
})

app.put('/api/tasks/:id', (req, res) => {
  const result = getTaskFields(req.body);
  if (result.error) {
    res.status(400).json({ error: result.error });
    return;
  }

  const tasks = readTasks();
  const taskIndex = tasks.findIndex((item) => item.id === req.params.id);
  if (taskIndex === -1) {
    res.status(404).json({ error: 'Task not found.' });
    return;
  }

  tasks[taskIndex] = {
    id: req.params.id,
    ...result.task,
    completed:
      result.task.completed ?? tasks[taskIndex].completed ?? false,
  }
  writeTasks(tasks);
  res.json(tasks[taskIndex]);
})

app.patch('/api/tasks/:id', (req, res) => {
  if (typeof req.body?.completed !== 'boolean') {
    res.status(400).json({ error: 'completed must be a boolean.' });
    return;
  }

  const tasks = readTasks();
  const taskIndex = tasks.findIndex((item) => item.id === req.params.id);
  if (taskIndex === -1) {
    res.status(404).json({ error: 'Task not found.' });
    return;
  }

  tasks[taskIndex] = { ...tasks[taskIndex], completed: req.body.completed }
  writeTasks(tasks);
  res.json(tasks[taskIndex]);
})

app.delete('/api/tasks/:id', (req, res) => {
  const tasks = readTasks();
  const taskIndex = tasks.findIndex((item) => item.id === req.params.id);
  if (taskIndex === -1) {
    res.status(404).json({ error: 'Task not found.' });
    return;
  }

  tasks.splice(taskIndex, 1);
  writeTasks(tasks);
  res.status(204).end();
})

app.use('/api', (req, res) => {
  res.status(404).json({ error: 'API route not found.' });
})

app.use((error, req, res, next) => {
  if (res.headersSent) {
    next(error)
    return
  }

  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    res.status(400).json({ error: 'Request body contains invalid JSON.' })
    return
  }

  console.error(error)
  res.status(500).json({ error: 'Internal server error.' })
})

app.listen(port, '127.0.0.1', () => {
  console.log(`Task API listening at http://localhost:${port}`);
})