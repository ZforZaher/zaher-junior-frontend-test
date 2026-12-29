import { configureStore } from '@reduxjs/toolkit'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fetchUsersPage } from '../services/usersApi'
import { loadUsers, saveUsers } from '../services/usersCache'
import reducer, { fetchUsers } from './usersSlice'

vi.mock('../services/usersApi', () => ({ fetchUsersPage: vi.fn() }))
vi.mock('../services/usersCache', () => ({ loadUsers: vi.fn(), saveUsers: vi.fn() }))

const ann = { id: 1, name: 'Ann' }
const bob = { id: 2, name: 'Bob' }
let store
const users = () => store.getState().users

beforeEach(() => {
  vi.resetAllMocks()
  store = configureStore({ reducer: { users: reducer } })
})

describe('usersSlice', () => {
  it('loads page 1, adds page 2, and saves a copy each time', async () => {
    fetchUsersPage.mockResolvedValueOnce({ users: [ann], total: 2 }).mockResolvedValueOnce({ users: [bob], total: 2 })
    await store.dispatch(fetchUsers(1))
    expect(users()).toMatchObject({ items: [ann], total: 2, status: 'succeeded', fromCache: false })
    await store.dispatch(fetchUsers(2))
    expect(users().items).toEqual([ann, bob])
    expect(saveUsers).toHaveBeenLastCalledWith({ items: [ann, bob], total: 2 })
  })

  it('shows the saved copy when the network fails', async () => {
    fetchUsersPage.mockRejectedValue(new Error('offline'))
    loadUsers.mockResolvedValue({ items: [ann], total: 2 })
    await store.dispatch(fetchUsers(1))
    expect(users()).toMatchObject({ items: [ann], status: 'succeeded', fromCache: true })
  })

  it('shows an error when the network fails and there is no copy', async () => {
    fetchUsersPage.mockRejectedValue(new Error('offline'))
    loadUsers.mockResolvedValue(null)
    await store.dispatch(fetchUsers(1))
    expect(users()).toMatchObject({ items: [], status: 'failed', error: expect.stringContaining('try again') })
  })

  it('keeps the users on screen when loading more fails', async () => {
    fetchUsersPage.mockResolvedValueOnce({ users: [ann], total: 2 }).mockRejectedValueOnce(new Error('offline'))
    await store.dispatch(fetchUsers(1))
    await store.dispatch(fetchUsers(2))
    expect(users()).toMatchObject({ items: [ann], status: 'failed', fromCache: false })
    expect(loadUsers).not.toHaveBeenCalled()
  })

  it('ignores a second fetch while one is running', async () => {
    fetchUsersPage.mockResolvedValue({ users: [ann], total: 2 })
    await Promise.all([store.dispatch(fetchUsers(1)), store.dispatch(fetchUsers(1))])
    expect(fetchUsersPage).toHaveBeenCalledTimes(1)
  })
})
