import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  icon: { color: '#fff' },
  container: {
    paddingBottom: 10,
    marginRight: 10,
    alignItems: 'flex-end',
  },
  mainButton: {
    backgroundColor: 'rgba(76, 175, 80, 0.9)',
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },
  actionsContainer: {
    alignItems: 'flex-end',
    marginBottom: 8,
    gap: 10,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 10,
  },
  actionIconCircle: {
    backgroundColor: 'rgba(76, 175, 80, 0.9)',
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
  actionTittle: {
    backgroundColor: 'rgba(76, 175, 80, 0.9)',
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
    minWidth: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 12,
    overflow: 'hidden',
  },
})
