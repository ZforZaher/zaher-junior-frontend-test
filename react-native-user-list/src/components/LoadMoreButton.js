import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native'
import { colors } from '../colors'

export default function LoadMoreButton({ loading, onPress }) {
  return (
    <Pressable
      style={styles.button}
      onPress={onPress}
      disabled={loading}
      accessibilityRole="button"
      accessibilityLabel="Load more"
      accessibilityState={{ disabled: loading, busy: loading }}
    >
      {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.label}>Load more</Text>}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: {
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: colors.accent,
  },
  label: { fontSize: 16, fontWeight: '600', color: '#fff' },
})
