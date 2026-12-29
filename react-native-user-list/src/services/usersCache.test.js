import AsyncStorage from '@react-native-async-storage/async-storage'
import { beforeEach, expect, it, vi } from 'vitest'
import { loadUsers, saveUsers } from './usersCache'

vi.mock('@react-native-async-storage/async-storage', () => ({ default: { getItem: vi.fn(), setItem: vi.fn() } }))

const copy = { items: [{ id: 1, name: 'Leanne' }], total: 10 }

beforeEach(() => {
  let saved = null
  AsyncStorage.getItem.mockImplementation(async () => saved)
  AsyncStorage.setItem.mockImplementation(async (key, text) => {
    saved = text
  })
})

it('gives back the copy it saved', async () => {
  await saveUsers(copy)
  expect(await loadUsers()).toEqual(copy)
})

it('gives null when nothing is saved, or the copy is damaged', async () => {
  expect(await loadUsers()).toBeNull()
  AsyncStorage.getItem.mockResolvedValue('{"items":')
  expect(await loadUsers()).toBeNull()
  AsyncStorage.getItem.mockResolvedValue('{"items":5}')
  expect(await loadUsers()).toBeNull()
})

it('does not fail when the phone cannot save', async () => {
  AsyncStorage.setItem.mockRejectedValue(new Error('full'))
  await expect(saveUsers(copy)).resolves.toBeUndefined()
})
