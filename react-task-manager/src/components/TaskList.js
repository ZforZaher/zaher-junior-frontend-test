import { useSelector } from 'react-redux'
import { selectVisibleTasks } from '../redux/tasksSlice'
import TaskItem from './TaskItem'

export default function TaskList() {
  const tasks = useSelector(selectVisibleTasks)
  const filter = useSelector((state) => state.tasks.filter)

  if (tasks.length === 0) {
    return (
      <p className="empty">
        {filter === 'All' ? 'No tasks yet. Add your first one above.' : `No tasks with ${filter} priority.`}
      </p>
    )
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  )
}
