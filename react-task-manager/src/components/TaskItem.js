import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { deleteTask, editTask, toggleTask } from '../redux/tasksSlice'
import TaskForm from './TaskForm'

export default function TaskItem({ task }) {
  const dispatch = useDispatch()
  const [isEditing, setIsEditing] = useState(false) // only this row needs it, so it stays out of Redux

  if (isEditing) {
    return (
      <li className="task">
        <TaskForm
          task={task}
          onSave={(values) => {
            dispatch(editTask({ id: task.id, ...values }))
            setIsEditing(false)
          }}
          onCancel={() => setIsEditing(false)}
        />
      </li>
    )
  }

  return (
    <li className={task.completed ? 'task done' : 'task'}>
      <label className="task-title">
        <input type="checkbox" checked={task.completed} onChange={() => dispatch(toggleTask(task.id))} />
        <span>{task.title}</span>
      </label>
      <span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span>
      <div className="actions">
        <button onClick={() => setIsEditing(true)} aria-label={`Edit ${task.title}`}>
          Edit
        </button>
        <button className="danger" onClick={() => dispatch(deleteTask(task.id))} aria-label={`Delete ${task.title}`}>
          Delete
        </button>
      </div>
    </li>
  )
}
