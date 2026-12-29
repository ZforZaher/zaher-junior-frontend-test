import { createSelector, createSlice, nanoid } from '@reduxjs/toolkit'

export const PRIORITIES = ['High', 'Medium', 'Low']

// A task: { id, title, priority: 'High' | 'Medium' | 'Low', completed }
const initialState = {
  items: [],
  filter: 'All', // 'All' or one priority
}

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: {
      // Runs first: builds the new task. The id is made here because a reducer must not do random work.
      prepare: ({ title, priority }) => ({
        payload: { id: nanoid(), title: title.trim(), priority, completed: false },
      }),
      reducer: (state, action) => {
        state.items.push(action.payload)
      },
    },

    // action.payload is the task's id
    toggleTask: (state, action) => {
      const task = state.items.find((t) => t.id === action.payload)
      if (task) task.completed = !task.completed
    },

    // action.payload is the task's id
    deleteTask: (state, action) => {
      state.items = state.items.filter((t) => t.id !== action.payload) 
    },

    // action.payload is { id, title, priority }
    editTask: (state, action) => {
      const { id, title, priority } = action.payload
      const task = state.items.find((t) => t.id === id)
      if (task) {
        task.title = title.trim()
        task.priority = priority
      }
    },

    // action.payload is 'All', 'High', 'Medium' or 'Low'
    setFilter: (state, action) => {
      state.filter = action.payload
    },
  },
})

// The filtered list is worked out here, never stored, so it can't disagree with the tasks.
// createSelector reuses its last result until the tasks or the filter change.
export const selectVisibleTasks = createSelector(
  [(state) => state.tasks.items, (state) => state.tasks.filter],
  (items, filter) => (filter === 'All' ? items : items.filter((t) => t.priority === filter)),
)

export const { addTask, toggleTask, deleteTask, editTask, setFilter } = tasksSlice.actions
export default tasksSlice.reducer
