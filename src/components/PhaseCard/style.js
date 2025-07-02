import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  bodyContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  menuBox: {
    //backgroundColor: 'rgba(24, 235, 250, 0.5)',
    borderRadius: 20,
    width: 140,
    height: 130,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
  },
  info: {
    fontSize: 17,
    color: 'white',
    textAlign: 'center',
    fontFamily: 'Ocean',
    textShadowColor: 'rgba(0,0,0,0.8)', // Sombra sutil negra
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
})
