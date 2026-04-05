import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  content: { flex: 1, justifyContent: 'center' },
  stepContentWrap: { flex: 1, position: 'relative' },
  navigation: { flexDirection: 'row', justifyContent: 'space-around' },
  icon: {
    fontSize: 48,
    backgroundColor: 'rgba(0, 191, 255, 0.32)',
    color: 'rgba(255, 255, 255, 0.92)',
    borderRadius: 24,
  },
  iconDisabled: {
    opacity: 0.45,
  },
  stepLoadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.22)',
    justifyContent: 'center',
    alignItems: 'center',
  },
})
