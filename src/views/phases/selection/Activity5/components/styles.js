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
    color: '#2ebd4dff',
    textAlign: 'left',
    textShadowColor: 'rgba(0,0,0,0.18)', // Sombra sutil negra
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  innerContainer: {
    flex: 0.98,
    justifyContent: 'space-between',
    flexDirection: 'row',
    width: '90%',
  },
  contenedorActividad: {
    flex: 0.98,
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 30,
    position: 'relative',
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
    color: '#2ebd4dff',
    textShadowColor: 'rgba(0,0,0,0.18)', // Sombra sutil negra
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  txtpuntaje: {
    fontSize: 24,
    fontFamily: 'ocean',
    color: '#2ebd4dff',
    textShadowColor: 'rgba(0,0,0,0.18)', // Sombra sutil negra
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
    fontSize: 28,
    color: '#000000',
    marginTop: 10,
    textAlign: 'center',
    fontWeight: 'bold',
    maxWidth: '50%',
  },

  //region JUEGO
  fondoEscena: {
    flex: 0.8,
    borderRadius: 30,
    overflow: 'hidden',
  },
  areaImagen: {
    width: '100%',
    height: '100%',
    resizeMode: 'stretch',
  },
  kitPanel: {
    flex: 0.2,
    marginLeft: 5,
    backgroundColor: '#fccfb1',
  },
  kitDragZone: {
    borderWidth: 2,
    borderRadius: 10,
    width: '100%',
    height: '24%',
    marginVertical: 2,
    paddingBottom: 10,
  },
  kitItem: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
  },
  kitImage: {
    width: '100%',
    height: '75%',
    resizeMode: 'contain',
  },
  kitText: {
    fontSize: 12,
    marginTop: 5,
    textAlign: 'center',
    fontFamily: 'ocean',
    color: '#000',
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
  },
})

export default styles
