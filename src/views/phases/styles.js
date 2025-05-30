import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  body: {
    flex: 0.95,
    alignItems: 'center',
    alignSelf: 'center',
    width: '85%',
    marginBottom: 50,
    backgroundColor: 'rgba(255, 232, 255,  0.5)',
    borderRadius: 20,
    justifyContent: 'space-evenly', // Espaciado uniforme entre filas
    paddingVertical: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around', // Espaciado uniforme entre tarjetas
    width: '100%',
    marginVertical: 10, // Espaciado entre filas
  },
  singleCardRow: {
    flexDirection: 'row',
    justifyContent: 'center', // Centrar la tarjeta única
    width: '100%',
    marginVertical: 10,
  },
})
