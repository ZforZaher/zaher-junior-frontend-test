import { memo } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { colors } from '../colors'

// memo: a card is drawn again only when its own user changes.
export default memo(function UserCard({ user }) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{user.name}</Text>
      <Text style={styles.detail}>{user.email}</Text>
      <Text style={styles.detail}>{user.address}</Text>
    </View>
  )
})

const styles = StyleSheet.create({
  card: {
    marginBottom: 10,
    padding: 16,
    gap: 4,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 8,
    backgroundColor: colors.surface,
  },
  name: { fontSize: 17, fontWeight: '600', color: colors.ink },
  detail: { fontSize: 15, color: colors.muted },
})
