const API_URL = 'http://localhost:3001/api/tasks'

async function request(url, options) {
  const response = await fetch(url, options);
  const result = response.status === 204 ? null : await response.json();

  if (!response.ok) {
    throw new Error(result.error || 'Unable to complete the task request.');
  }

  return result;
}

export function getTasks() {
  return request(API_URL);
}

export function createTask(task) {
  return request(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task),
  });
}

export function updateTask(id, task) {
  return request(`${API_URL}/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task),
  });
}

export function toggleTaskCompleted(id, completed) {
  return request(`${API_URL}/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed }),
  });
}

export function deleteTask(id) {
  return request(`${API_URL}/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}
