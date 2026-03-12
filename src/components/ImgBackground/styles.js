import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  headerContent: { padding: 20, alignItems: 'center' },
  container: { flex: 1, justifyContent: 'space-between' },
  name: { fontSize: 30, color: '#FFFFFF', fontFamily: 'ocean' },
  header: { backgroundColor: 'rgba(0, 188, 212, 0.7)' },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: 'white',
    resizeMode: 'cover',
  },
})
