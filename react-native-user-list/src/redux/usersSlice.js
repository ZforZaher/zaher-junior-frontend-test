import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchUsersPage } from '../services/usersApi'
import { loadUsers, saveUsers } from '../services/usersCache'

const initialState = {
  items: [], // each user: { id, name, email, address }
  total: 0, // how many users the API has
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  fromCache: false, // true when we show the saved copy
}

// Page 1 starts the list, the next pages are added to it.
export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (page, { getState, rejectWithValue }) => {
    try {
      const { users, total } = await fetchUsersPage(page)
      const items = page === 1 ? users : [...getState().users.items, ...users]
      await saveUsers({ items, total })
      return { items, total, fromCache: false }
    } catch {
      const cached = page === 1 ? await loadUsers() : null
      if (cached) return { ...cached, fromCache: true }
      return rejectWithValue("Couldn't load users. Check your connection and try again.")
    }
  },
  // Skip the call if one is already running, so the same page is never added twice.
  { condition: (page, { getState }) => getState().users.status !== 'loading' },
)

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload.items
        state.total = action.payload.total
        state.fromCache = action.payload.fromCache
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
      })
  },
})

export default usersSlice.reducer
