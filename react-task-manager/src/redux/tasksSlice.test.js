import { describe, expect, it } from 'vitest'
import reducer, { addTask, deleteTask, editTask, selectVisibleTasks, setFilter, toggleTask } from './tasksSlice'

const milk = { id: '1', title: 'Buy milk', priority: 'Low', completed: false }
const report = { id: '2', title: 'Send report', priority: 'High', completed: false }
const start = { items: [milk, report], filter: 'All' }

describe('tasksSlice', () => {
  it('adds a task with its own id, trimmed and not completed', () => {
    const { items } = reducer(undefined, addTask({ title: '  Call Ali ', priority: 'Medium' }))
    expect(items).toEqual([{ id: expect.any(String), title: 'Call Ali', priority: 'Medium', completed: false }])
  })

  it('toggles only the chosen task, and back again', () => {
    const once = reducer(start, toggleTask('2'))
    expect(once.items.map((task) => task.completed)).toEqual([false, true])
    expect(reducer(once, toggleTask('2')).items[1].completed).toBe(false)
  })

  it('deletes only the chosen task', () => {
    expect(reducer(start, deleteTask('1')).items).toEqual([report])
  })

  it('edits the title and priority, and keeps the rest', () => {
    const { items } = reducer(start, editTask({ id: '1', title: 'Buy bread', priority: 'High' }))
    expect(items).toEqual([{ ...milk, title: 'Buy bread', priority: 'High' }, report])
  })

  it('changes the filter without touching the tasks', () => {
    expect(reducer(start, setFilter('High'))).toEqual({ ...start, filter: 'High' })
  })
  it('shows every task, or only the chosen priority', () => {
    expect(selectVisibleTasks({ tasks: start })).toEqual([milk, report])
    expect(selectVisibleTasks({ tasks: { ...start, filter: 'High' } })).toEqual([report])
    expect(selectVisibleTasks({ tasks: { ...start, filter: 'Medium' } })).toEqual([])
  })
})
