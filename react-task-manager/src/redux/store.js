import { configureStore } from '@reduxjs/toolkit'
import { loadTasks, saveTasks } from './storage'
import tasksReducer from './tasksSlice'

export const store = configureStore({
  reducer: { tasks: tasksReducer },
  preloadedState: { tasks: { items: loadTasks(), filter: 'All' } },
})

// Runs after every action. Saving is done here because a reducer must stay pure.
let savedTasks = store.getState().tasks.items
store.subscribe(() => {
  const { items } = store.getState().tasks
  if (items === savedTasks) return // only the filter changed
  savedTasks = items
  saveTasks(items)
})
