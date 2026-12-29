import { useState } from 'react'
import { PRIORITIES } from '../redux/tasksSlice'

// Used twice: without `task` it adds a new one, with `task` it edits that one.
export default function TaskForm({ task, onSave, onCancel }) {
  const [title, setTitle] = useState(task ? task.title : '')
  const [priority, setPriority] = useState(task ? task.priority : 'Medium')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault() // stops the browser from reloading the page
    if (!title.trim()) {
      setError('Write a title for the task first.')
      return
    }
    onSave({ title, priority })
    if (!task) setTitle('') // ready for the next new task
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label className="title-field">
        {task ? 'Title' : 'New task'}
        <input
          value={title}
          onChange={(event) => {
            setTitle(event.target.value)
            setError('')
          }}
          aria-invalid={Boolean(error)}
          autoFocus={Boolean(task)}
        />
      </label>

      <label>
        Priority
        <select value={priority} onChange={(event) => setPriority(event.target.value)}>
          {PRIORITIES.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>

      <div className="actions">
        <button className="primary">{task ? 'Save' : 'Add task'}</button>
        {task && (
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </form>
  )
}
