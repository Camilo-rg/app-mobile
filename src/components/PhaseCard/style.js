import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  bodyContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  menuBox: {
    backgroundColor: 'rgba(61, 221, 146, 0.7)',
    borderRadius: 20,
    width: 120,
    height: 130,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 10,
    shadowColor: 'black',
    shadowOffset: {
      width: 5,
      height: 5,
    },
    shadowRadius: 10,
    shadowOpacity: 0.5,
    elevation: 10,
  },
  icon: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
  },
  info: {
    fontSize: 17,
    color: 'black',
    textAlign: 'center',
  },
})
