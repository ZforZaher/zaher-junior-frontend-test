import { PRIORITIES } from './tasksSlice'

// The only file that touches localStorage.
const KEY = 'task-manager/tasks'

const isTask = (t) =>
  typeof t?.id === 'string' &&
  typeof t.title === 'string' &&
  typeof t.completed === 'boolean' &&
  PRIORITIES.includes(t.priority)

export function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(saved) ? saved.filter(isTask) : []
  } catch {
    return [] // damaged text, or storage is blocked: start empty instead of crashing
  }
}

export function saveTasks(tasks) {
  try {
    localStorage.setItem(KEY, JSON.stringify(tasks))
  } catch {
    // Storage is full or blocked: the app still works, but only until the page is closed.
  }
}
