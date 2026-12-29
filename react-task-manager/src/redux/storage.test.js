import { beforeEach, expect, it, vi } from 'vitest'
import { loadTasks, saveTasks } from './storage'

const task = { id: '1', title: 'Buy milk', priority: 'Low', completed: false }
let saved

beforeEach(() => {
  saved = null
  vi.stubGlobal('localStorage', {
    getItem: () => saved,
    setItem: (key, text) => {
      saved = text
    },
  })
})

it('gives back the tasks it saved', () => {
  saveTasks([task])
  expect(loadTasks()).toEqual([task])
})

it('starts empty when nothing is saved, or the saved text is damaged', () => {
  expect(loadTasks()).toEqual([])
  saved = '[{"id":'
  expect(loadTasks()).toEqual([])
  saved = '{"a":1}'
  expect(loadTasks()).toEqual([])
})

it('drops saved entries that are not tasks', () => {
  saved = JSON.stringify([null, { id: '2' }, task])
  expect(loadTasks()).toEqual([task])
})

it('does not crash when storage is full or blocked', () => {
  const fail = () => {
    throw new Error('blocked')
  }
  vi.stubGlobal('localStorage', { getItem: fail, setItem: fail })
  expect(loadTasks()).toEqual([])
  expect(() => saveTasks([task])).not.toThrow()
})
