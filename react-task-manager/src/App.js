import { useDispatch } from 'react-redux'
import TaskFilter from './components/TaskFilter'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import { addTask } from './redux/tasksSlice'

export default function App() {
  const dispatch = useDispatch()

  return (
    <main>
      <h1>Task Manager</h1>
      <TaskForm onSave={(values) => dispatch(addTask(values))} />
      <TaskFilter />
      <TaskList />
    </main>
  )
}
