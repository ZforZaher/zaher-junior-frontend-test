import { StatusBar } from 'expo-status-bar'
import { StyleSheet, Text } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { Provider } from 'react-redux'
import { colors } from './colors'
import UserList from './components/UserList'
import { store } from './redux/store'

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <SafeAreaView style={styles.screen}>
          <Text style={styles.heading} accessibilityRole="header">
            Users
          </Text>
          <UserList />
          <StatusBar style="dark" />
        </SafeAreaView>
      </SafeAreaProvider>
    </Provider>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingHorizontal: 16, backgroundColor: colors.page },
  heading: { marginVertical: 12, fontSize: 28, fontWeight: '700', color: colors.ink },
})
