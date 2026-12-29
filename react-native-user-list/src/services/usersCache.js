import AsyncStorage from '@react-native-async-storage/async-storage'

// The only file that touches AsyncStorage: the copy of the users kept on the phone.
const KEY = 'user-list/users'

export async function saveUsers({ items, total }) {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify({ items, total }))
  } catch {
    // Could not save the copy: the users still show, they just won't be there offline.
  }
}

// Returns { items, total }, or null when there is no usable copy.
export async function loadUsers() {
  try {
    const saved = JSON.parse(await AsyncStorage.getItem(KEY))
    return Array.isArray(saved?.items) ? saved : null
  } catch {
    return null
  }
}
