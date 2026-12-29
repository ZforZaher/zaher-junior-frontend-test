import { useEffect, useMemo, useState } from 'react'
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native'
import { useDispatch, useSelector } from 'react-redux'
import { colors } from '../colors'
import { fetchUsers } from '../redux/usersSlice'
import { PAGE_SIZE } from '../services/usersApi'
import LoadMoreButton from './LoadMoreButton'
import SearchBar from './SearchBar'
import UserCard from './UserCard'

// Kept outside the component so FlatList gets the same functions on every draw.
const keyExtractor = (user) => String(user.id)
const renderItem = ({ item }) => <UserCard user={item} />

export default function UserList() {
  const dispatch = useDispatch()
  const { items, total, status, error, fromCache } = useSelector((state) => state.users)
  const [search, setSearch] = useState('')

  // Runs once, when the screen opens.
  useEffect(() => {
    dispatch(fetchUsers(1))
  }, [dispatch])

  const visibleUsers = useMemo(() => {
    const text = search.trim().toLowerCase()
    return items.filter((user) => user.name.toLowerCase().includes(text))
  }, [items, search])

  const loading = status === 'loading'
  const hasMore = items.length < total && !fromCache
  const retry = () => dispatch(fetchUsers(1))
  const loadMore = () => dispatch(fetchUsers(items.length / PAGE_SIZE + 1))

  if (items.length === 0) {
    return (
      <View style={styles.center}>
        {error ? (
          <>
            <Text style={styles.message}>{error}</Text>
            <RetryButton onPress={retry} />
          </>
        ) : (
          <ActivityIndicator size="large" color={colors.accent} accessibilityLabel="Loading users" />
        )}
      </View>
    )
  }

  return (
    <View style={styles.fill}>
      <SearchBar value={search} onChange={setSearch} />

      {fromCache && (
        <View style={styles.notice}>
          <Text style={styles.noticeText}>Couldn't connect. These are the last saved users.</Text>
          <RetryButton loading={loading} onPress={retry} />
        </View>
      )}

      <FlatList
        data={visibleUsers}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.message}>
            No user matches “{search.trim()}”.{hasMore ? ' Load more users to search them too.' : ''}
          </Text>
        }
        ListFooterComponent={
          hasMore ? (
            <>
              {error && <Text style={styles.error}>{error}</Text>}
              <LoadMoreButton loading={loading} onPress={loadMore} />
            </>
          ) : null
        }
      />
    </View>
  )
}

function RetryButton({ loading, onPress }) {
  return (
    <Pressable style={styles.retry} onPress={onPress} accessibilityRole="button">
      <Text style={styles.retryText}>{loading ? 'Trying…' : 'Try again'}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  list: { paddingBottom: 24 },
  message: { paddingVertical: 16, fontSize: 16, lineHeight: 23, textAlign: 'center', color: colors.muted },
  error: { marginBottom: 10, fontSize: 15, textAlign: 'center', color: colors.error },
  notice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
    paddingLeft: 14,
    borderRadius: 8,
    backgroundColor: colors.notice,
  },
  noticeText: { flex: 1, paddingVertical: 10, fontSize: 15, color: colors.ink },
  retry: { minHeight: 48, justifyContent: 'center', paddingHorizontal: 14 },
  retryText: { fontSize: 16, fontWeight: '600', color: colors.accent },
})
