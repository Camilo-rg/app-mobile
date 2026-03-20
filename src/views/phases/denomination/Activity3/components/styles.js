import { StyleSheet } from 'react-native'

//region PLANTILLA
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF',
  },
  instructions1: {
    fontSize: 30,
    fontFamily: 'akaju',
    color: '#e65a9bff',
    textAlign: 'left',
    textShadowColor: 'rgba(0,0,0,0.75)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  innerContainer: {
    flex: 0.96,
    justifyContent: 'space-between',
    flexDirection: 'row',
    width: '90%',
  },
  contenedorActividad: {
    flex: 0.78,
    flexDirection: 'row',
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
    width: '60%',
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
    color: '#e65a9bff',
  },
  txtpuntaje: {
    fontSize: 24,
    fontFamily: 'ocean',
    color: '#e65a9bff',
    textShadowColor: 'rgba(0,0,0,0.75)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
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
  contenedorBocina: {
    zIndex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
    marginLeft: 10,
    position: 'absolute',
  },

  bocina: {
    width: 30,
    height: 30,
  },
  bocinaText: {
    fontSize: 15,
    borderWidth: 1,
    borderColor: 'black',
    backgroundColor: 'white',
    paddingHorizontal: 10,
    marginLeft: 10,
  },
  congratulationsContainer: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    bottom: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lottieAnimation: {
    width: 500,
    height: 400,
    // Añade un margen inferior para separar la animación del texto
  },
  congratulationsText: {
    fontSize: 28, // Aumenta el tamaño de la fuente si deseas que sea más visible
    color: '#000000',
    marginTop: 10,
    textAlign: 'center',
    fontWeight: 'bold',
    maxWidth: '50%',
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
  bocinaImg: {
    width: 60,
    height: 60,
    position: 'absolute',
    bottom: 5,
    left: '2%',
    resizeMode: 'contain',
    zIndex: 10,
  },

  //region JUEGO
  contenedorCaracteristicas: {
    flex: 0.7,
    zIndex: 1,
  },
  caracteristicasDragZone: {
    backgroundColor: '#fff',
    paddingVertical: 3,
    paddingHorizontal: 6,
    position: 'absolute',
    borderWidth: 2,
    borderColor: '#000',
    borderRadius: 10,
    top: 100,
  },
  contenedorCanastas: {
    flex: 0.3,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  canastaDropZone: {
    width: '50%',
    height: '33%',
    marginHorizontal: 0,
    marginVertical: 25,
    position: 'relative',
  },
  canastaFondo: {
    minWidth: '100%',
    height: '100%',
    resizeMode: 'contain',
    alignItems: 'center',
    justifyContent: 'center',
  },
  canastaFruta: {
    height: '50%',
    width: '50%',
    resizeMode: 'contain',
    position: 'absolute',
    bottom: 0,
  },
  canastaFrutaPila: {
    height: '75%',
    width: '75%',
    resizeMode: 'contain',
    position: 'absolute',
    bottom: 15,
    zIndex: -1,
  },
})

export default styles
