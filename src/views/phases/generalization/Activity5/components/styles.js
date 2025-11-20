import { StyleSheet } from 'react-native'

const styles = StyleSheet.create({
  pantalla: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF',
  },
  instructions1: {
    fontSize: 30,
    fontFamily: 'Akaju',
    color: '#e6c719ff',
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
    backgroundColor: 'transparent',
  },
  contenedorActividad: {
    flex: 0.78,
    borderRadius: 30,
    borderStyle: 'dashed',
  },
  blurPuntaje: {
    flex: 0.2,
    overflow: 'hidden',
    borderRadius: 30,
    alignItems: 'center',
    borderStyle: 'dashed',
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
    color: '#e6c719ff',
  },
  txtpuntaje: {
    fontSize: 24,
    fontFamily: 'Ocean',
    color: '#e6c719ff',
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
    fontSize: 20,
    borderWidth: 1,
    borderColor: 'black',
    backgroundColor: 'white',
    paddingHorizontal: 10,
    marginLeft: 10,
    maxWidth: 350,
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

  //region JUEGO
  dialogoDropZone: {
    height: '40%',
    alignSelf: 'flex-end',
    position: 'relative',
  },
  dialogoImagen: {
    height: '100%',
    resizeMode: 'stretch',
    aspectRatio: 1,
  },
  personajeDropZone: {
    height: '60%',
    alignSelf: 'flex-end',
  },
  personajeImagen: {
    height: '100%',
    aspectRatio: 0.4,
    resizeMode: 'contain',
  },

  //region PARTE 1
  juego1: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: '10%',
    borderRadius: 20,
    overflow: 'hidden',
  },
  parejaEnBurbuja: {
    position: 'absolute',
    flexDirection: 'col',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '20%',
    marginHorizontal: '10%',
  },
  iconoComida: {
    width: '40%',
    height: undefined,
    resizeMode: 'contain',
    aspectRatio: 1,
  },
  iconoBebida: {
    width: '40%',
    height: undefined,
    resizeMode: 'contain',
    aspectRatio: 0.7,
  },

  //region PARTE 2
  juego2: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderRadius: 20,
    overflow: 'hidden',
  },
  patinesContainer: {
    marginTop: '12%',
    marginBottom: '10%',
    justifyContent: 'center',
    flexWrap: 'wrap',
    flex: 0.45,
    flexDirection: 'row',
  },
  iconoPatin: {
    position: 'absolute',
    width: '70%',
    height: 'auto',
    marginTop: '10%',
    marginHorizontal: '10%',
    resizeMode: 'contain',
    aspectRatio: 1,
  },

  //region PARTE 3
  juego3: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    borderRadius: 25,
    overflow: 'hidden',
  },
  celebrationContainer: {
    flex: 1,
    backgroundColor: '#F9F8FD',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  celebrationAnimation: {
    width: 700,
    height: 400,
    position: 'absolute',
  },
  congratsText: {
    fontSize: 32,
    color: '#FF6F61',
    textAlign: 'center',
    marginTop: 20,
    fontFamily: 'Ocean',
  },
  subText: {
    fontSize: 20,
    color: '#555',
    textAlign: 'center',
    marginTop: 10,
    fontFamily: 'Ocean',
  },
})

export default styles
