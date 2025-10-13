import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  image: {
    width: 100,
    height: 100,
    borderRadius: 100,
    resizeMode: 'cover',
  },
  card: {
    width: 150,
    height: 150,
    display: 'flex',
    borderRadius: 100,
    marginBottom: 20,
    alignItems: 'center',
    marginInline: 'auto',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 191, 255, 0.47)',
  },
  icon: {
    width: 200,
    height: 200,
    padding: 45,
    borderRadius: 100,
    marginInline: 'auto',
    color: 'rgba(0, 191, 255, 0.47)',
    backgroundColor: 'rgba(255, 255, 255, 0.89)',
  },

  closeIcon: {
    right: -40,
    padding: 10,
    fontSize: 24,
    color: 'white',
    borderRadius: 100,
    position: 'absolute',
    backgroundColor: 'rgba(255, 0, 0, 0.47)',
  },
})
