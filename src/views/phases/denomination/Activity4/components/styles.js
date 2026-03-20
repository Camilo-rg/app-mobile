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
    color: '#c7da70ff',
    textAlign: 'left',
    textShadowColor: 'rgba(0,0,0,0.75)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  innerContainer: {
    flex: 0.96,
    justifyContent: 'space-between',
    flexDirection: 'row',
    width: '95%',
  },
  contenedorActividad: {
    flex: 0.8,
    backgroundColor: '#fff',
    borderRadius: 30,
  },
  blurPuntaje: {
    flex: 0.17,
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
    color: '#c7da70ff',
    textShadowColor: 'rgba(0,0,0,0.75)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  txtpuntaje: {
    fontSize: 24,
    fontFamily: 'ocean',
    color: '#c7da70ff',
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
    borderWidth: 2,
    borderColor: '#000000',
    borderRadius: 16,
    backgroundColor: '#FFF0F7',
    paddingHorizontal: 12,
    marginLeft: 10,
    color: 'rgb(55, 187, 43)',
    fontWeight: '600',
    shadowColor: '#201d1e',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 3,
  },

  celebracionContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  textoCelebracion: {
    fontSize: 40,
    fontFamily: 'akaju',
    color: '#da70d6',
    textAlign: 'center',
    marginTop: -50,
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
    right: '2%',
    resizeMode: 'contain',
  },

  //region JUEGO
  contenedorJuego: {
    flex: 1,
    borderRadius: 30,
    overflow: 'visible',
  },
  saraDropZone: {
    position: 'absolute',
  },
  sara: {
    height: '100%',
    width: '100%',
    zIndex: 0,
    resizeMode: 'contain',
  },
  closet: {
    position: 'absolute',
    resizeMode: 'contain',
  },
  sobre: {
    height: 60,
    width: 80,
    resizeMode: 'stretch',
  },

  ropaDragZone: {
    zIndex: 1,
    position: 'absolute',
  },

  ropa: {
    width: '100%',
    height: '100%',
  },
})

export default styles
