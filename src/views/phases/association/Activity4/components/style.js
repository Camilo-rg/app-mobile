import { StyleSheet } from 'react-native'

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF',
  },
  title: {
    fontSize: 30,
    fontFamily: 'akaju',
    color: '#00bfff',
    textAlign: 'left',
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 10,
  },
  viewInstru1: {
    flex: 0.5,
    alignItems: 'center',
  },
  viewInstru2: {
    borderWidth: 2,
    flex: 0.7,
    marginLeft: 5,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  text1: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  imageBocina: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
    marginStart: 10,
  },
  innerContainer: {
    flex: 0.96,
    justifyContent: 'space-between',
    flexDirection: 'row',
    width: '90%',
  },
  contenedorActividad: {
    flexDirection: 'row',
    flex: 0.78,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    borderRadius: 30,
    alignContent: 'space-between',
  },
  blurPuntaje: {
    flex: 0.2,
    overflow: 'hidden',
    borderRadius: 30,
    alignItems: 'center',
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
    fontSize: 22,
    fontFamily: 'ocean',
    color: '#06AED5',
  },
  cajaBoton: {
    backgroundColor: '#00bfff',
    borderRadius: 30,
    paddingVertical: 1,
    width: 50,
  },
  TextoBoton: {
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
    fontSize: 20,
  },
  imagActivi: {
    width: 250,
    height: 70,
    resizeMode: 'contain',
  },
  viewImgs: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  combinationContainer: {
    flexDirection: 'row', // Alinea imagen y cuadrado en fila
    alignItems: 'center',
  },
  image: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
  },
  viewColor: {
    borderWidth: 2,
    flex: 0.3,
    alignItems: 'center',
    borderRadius: 20,
    margin: 10,
    marginLeft: 40,
  },
  activeColor: {
    opacity: 0.99, // Reducir opacidad para indicar que está completada
  },
  dropZoneSquare: {
    width: 60, // Tamaño del cuadrado
    height: 60,
    borderWidth: 2,
    borderColor: 'black',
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
  lottie: { width: 700, height: 700, alignSelf: 'center', marginTop: '10%' },
  floatingText: {
    fontSize: 30,
    fontWeight: 'bold',
    color: 'black',
    textAlign: 'center',
    position: 'absolute', // Asegura que el texto se posicione sobre la animación
    top: '40%', // Ajusta según lo necesites
    zIndex: 10, // Asegura que el texto esté por encima de la animación
    width: '100%',
  },
})
export default styles
