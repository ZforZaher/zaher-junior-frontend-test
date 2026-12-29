import { StyleSheet, TextInput } from 'react-native'
import { colors } from '../colors'

export default function SearchBar({ value, onChange }) {
  return (
    <TextInput
      style={styles.input}
      value={value}
      onChangeText={onChange}
      placeholder="Search by name"
      placeholderTextColor={colors.muted}
      accessibilityLabel="Search by name"
      autoCorrect={false}
      clearButtonMode="while-editing"
    />
  )
}

const styles = StyleSheet.create({
  input: {
    height: 48,
    marginBottom: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 8,
    backgroundColor: colors.surface,
    fontSize: 16,
    color: colors.ink,
  },
})
