import { StyleSheet } from 'react-native'

//region PLANTILLA
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff3b',
  },
  instructions1: {
    fontSize: 32,
    fontFamily: 'akaju',
    color: '#FFD700',
    textAlign: 'left',
    textShadowColor: 'rgba(0,0,0,0.75)', // Sombra sutil negra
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
    zIndex: 1,
    flexDirection: 'row',
    flex: 0.78,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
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
    color: '#FFD700',
  },
  txtpuntaje: {
    fontSize: 24,
    fontFamily: 'ocean',
    color: '#FFD700',
    textShadowColor: 'rgba(0,0,0,0.75)', // Sombra sutil negra
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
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

  //region JUEGO
  contenedorFrutas: {
    flex: 1,
    zIndex: 1,
    //borderWidth: 2,
  },
  contenedorBolsas: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    //borderWidth: 2,
  },
  bolsasDropZone: {
    width: '50%',
    height: '33%',
    marginHorizontal: 0,
    position: 'relative',
  },
  bolsasFondo: {
    minWidth: '100%',
    height: '100%',
    resizeMode: 'contain',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bolsasItem: {
    height: '60%',
    width: '60%',
    resizeMode: 'contain',
    position: 'absolute',
    bottom: 5,
  },
  frutasDragZone: {
    width: 80,
    height: 80,
    position: 'absolute',
    borderRadius: 10,
    top: 100,
  },
  frutas: {
    resizeMode: 'contain',
    height: '100%',
    width: '100%',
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
    zIndex: 20,
  },
})

export default styles
