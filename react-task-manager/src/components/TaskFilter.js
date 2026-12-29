import { useDispatch, useSelector } from 'react-redux'
import { PRIORITIES, setFilter } from '../redux/tasksSlice'

export default function TaskFilter() {
  const dispatch = useDispatch()
  const items = useSelector((state) => state.tasks.items)
  const filter = useSelector((state) => state.tasks.filter)

  const countOf = (name) => (name === 'All' ? items.length : items.filter((t) => t.priority === name).length)

  return (
    <div className="filter" role="group" aria-label="Filter by priority">
      {['All', ...PRIORITIES].map((name) => (
        <button key={name} aria-pressed={filter === name} onClick={() => dispatch(setFilter(name))}>
          {name} <span className="count">{countOf(name)}</span>
        </button>
      ))}
    </div>
  )
}
