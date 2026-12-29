// The only file that knows the API: its address, and what its data looks like.
const API_URL = 'https://jsonplaceholder.typicode.com/users'
const TIMEOUT_MS = 10000
export const PAGE_SIZE = 5

// Keeps only what the app shows, and joins the address into one line.
export function toUser({ id, name, email, address }) {
  return { id, name, email, address: `${address.street}, ${address.city}, ${address.zipcode}` }
}

export async function fetchUsersPage(page) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS) // give up on a very slow network

  try {
    const response = await fetch(`${API_URL}?_page=${page}&_limit=${PAGE_SIZE}`, { signal: controller.signal })
    // fetch does not fail on an answer like 500, so we check it ourselves
    if (!response.ok) throw new Error(`The server answered ${response.status}`)

    const users = await response.json()
    return { users: users.map(toUser), total: Number(response.headers.get('X-Total-Count')) }
  } finally {
    clearTimeout(timer)
  }
}
