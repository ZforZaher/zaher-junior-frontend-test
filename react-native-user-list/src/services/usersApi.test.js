import { afterEach, describe, expect, it, vi } from 'vitest'
import { fetchUsersPage, toUser } from './usersApi'

const apiUser = {
  id: 1,
  name: 'Leanne Graham',
  email: 'leanne@example.com',
  phone: '123',
  address: { street: 'Kulas Light', suite: 'Apt. 556', city: 'Gwenborough', zipcode: '92998-3874' },
}

afterEach(() => vi.unstubAllGlobals())

describe('usersApi', () => {
  it('keeps the fields we show and joins the address', () => {
    expect(toUser(apiUser)).toEqual({
      id: 1,
      name: 'Leanne Graham',
      email: 'leanne@example.com',
      address: 'Kulas Light, Gwenborough, 92998-3874',
    })
  })

  it('asks for one page and reads the total', async () => {
    const fetch = vi.fn(async () => new Response(JSON.stringify([apiUser]), { headers: { 'X-Total-Count': '10' } }))
    vi.stubGlobal('fetch', fetch)
    expect(await fetchUsersPage(2)).toEqual({ users: [toUser(apiUser)], total: 10 })
    expect(fetch.mock.calls[0][0]).toContain('/users?_page=2&_limit=5')
  })

  it('treats an error answer from the server as a failure', async () => {
    vi.stubGlobal('fetch', async () => new Response('{}', { status: 500 }))
    await expect(fetchUsersPage(1)).rejects.toThrow('500')
  })
})
