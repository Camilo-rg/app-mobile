import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerContainer: {
    flex: 0.96,
    justifyContent: 'space-between',
    flexDirection: 'row',
    width: '90%',
  },
  contenedorActividad: {
    flex: 0.78,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    borderRadius: 30,
    alignContent: 'space-between',
  },
  contDescrip: { width: '90%' },
  instructions1: {
    fontSize: 30,
    fontFamily: 'Akaju',
    color: '#fc6e3d',
    textAlign: 'left',
    textShadowColor: 'rgba(0,0,0,0.18)', // Sombra sutil negra
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  instruction2: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  contenedorIzq: {
    flex: 1,
    zIndex: 2,
    position: 'relative',
  },
  contenedorDer: {
    flex: 0.8,
    alignItems: 'center',
    flexWrap: 'wrap',
    alignContent: 'space-around',
    pointerEvents: 'box-none',
  },

  filaDeImagenes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageContainer: {
    display: 'flex',
    justifyContent: 'center',
    width: 100,
    height: 100,
    alignItems: 'center',
    marginTop: 10,
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 8,
    resizeMode: 'contain',
    borderColor: '#b8860b',
  },
  imageBocina: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
    marginLeft: 10,
  },
  viewInstru2: {
    flexDirection: 'row',
    marginLeft: 20,
    alignItems: 'center',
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
  sampleSlot: {
    alignItems: 'center',
    margin: 10,
    flexDirection: 'row',
  },
  dropZoneContainer: {
    padding: 2,
    pointerEvents: 'box-none',
  },
  dropZone: {
    width: 70,
    height: 70,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#b8860b',
    marginTop: 4,
    marginRight: 10,
    backgroundColor: 'rgba(211, 67, 67, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  txtPuntajeInterno: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#fc6e3d',
  },
  txtpuntaje: {
    fontSize: 24,
    fontFamily: 'Ocean',
    color: '#fc6e3d',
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
  estampillas: {
    width: 55,
    height: 55,
    resizeMode: 'stretch',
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
