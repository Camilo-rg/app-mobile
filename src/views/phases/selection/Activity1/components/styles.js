import { StyleSheet } from 'react-native'

const styles = StyleSheet.create({
  floatingText: {
    fontSize: 30,
    fontWeight: 'bold',
    color: 'black',
    textAlign: 'center',
    position: 'absolute', // Asegura que el texto se posicione sobre la animación
    top: '40%', // Ajusta según lo necesites
    //left: '50%', // Centra horizontalmente
    //transform: [{ translateX: -100 }], // Ajusta para centrar el texto con un valor de desplazamiento
    zIndex: 10, // Asegura que el texto esté por encima de la animación
    width: '100%',
  },
  textWithIconContainer: {
    flexDirection: 'row', // Alinea el texto y el ícono horizontalmente
    alignItems: 'center', // Alinea el texto y el ícono verticalmente en el centro
    marginTop: 0, // Añade un poco de espacio arriba
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerContainer: {
    flex: 0.95,
    width: '90%',
    justifyContent: 'space-between',
    flexDirection: 'row',
    //marginBottom: 10,
  },
  activityContainer: {
    //flexDirection: 'row',
    flex: 0.96,
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 30,
    marginRight: 15,
  },
  textData: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginRight: 10, // Añade espacio entre el texto y el ícono
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 5,
  },
  soundButton: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -5,
  },
  soundIcon: {
    fontSize: 20, // Asegúrate de que el ícono sea más grande
  },
  imageContainer: {
    alignItems: 'center',
    marginVertical: 0,
  },
  lottie: { width: 700, height: 700, alignSelf: 'center', marginTop: '10%' },

  image: {
    width: 180,
    height: 180,
    resizeMode: 'contain',
  },
  optionsContainer: {
    flexDirection: 'row',
    marginTop: 10,
  },
  option: {
    borderWidth: 1,
    borderRadius: 10,
    marginLeft: 20,
  },
  optionImage: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
  },
  incorrectOption: {
    shadowColor: 'red',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 5,
    borderColor: 'red',
    borderWidth: 2,
  },
  correctOption: {
    shadowColor: 'green',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 5,
    borderColor: 'green',
    borderWidth: 2,
  },
  blurPuntaje: {
    flex: 0.2,
    overflow: 'hidden',
    borderRadius: 30,
    alignItems: 'center',
    padding: 10,
  },
  viewScore: {
    alignItems: 'center',
    borderWidth: 2,
    width: '50%',
    borderRadius: 20,
  },
  estampillas: {
    width: 55,
    height: 55,
    resizeMode: 'stretch',
  },
  txtPuntajeInterno: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#06AED5',
  },
  txtpuntaje: {
    fontSize: 25,
    fontFamily: 'Ocean',
    color: '#06AED5',
  },
  instructions1: {
    fontSize: 28,
    fontFamily: 'Akaju',
    color: '#00bfff',
    textAlign: 'left',
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 10,
  },
  errorIcon: {
    width: 42,
    height: 40,
    marginRight: 10,
  },
  errorText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#d32f2f',
  },
})
export default styles
