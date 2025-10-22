import { StyleSheet } from 'react-native'

//region PLANTILLA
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
    color: '#da70d6',
    textAlign: 'left',
  },
  innerContainer: {
    flex: 0.96,
    justifyContent: 'space-between',
    flexDirection: 'row',
    width: '90%',
  },
  contenedorActividad: {
    flex: 0.78,
    backgroundColor: '#fff',
    borderRadius: 30,
    /* borderStyle: 'dashed',
    borderWidth: 2,
    borderColor: '#5f9ea0', */
  },
  blurPuntaje: {
    flex: 0.2,
    overflow: 'hidden',
    borderRadius: 30,
    alignItems: 'center',
    /* borderStyle: 'dashed',
    borderWidth: 2,
    borderColor: '#5f9ea0', */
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

    color: '#da70d6',
  },
  txtpuntaje: {
    fontSize: 24,
    fontFamily: 'Ocean',
    color: '#da70d6',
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
  juego: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderRadius: 20,
    overflow: 'hidden',
  },
  objetosContainer: {
    justifyContent: 'center',
    flexWrap: 'wrap',
    flex: 0.6,
    flexDirection: 'row',
  },
  categoriasContainer: {
    borderWidth: 2,
    width: '90%',
    height: '70%',
    justifyContent: 'flex-start',
  },
  txtCategoria: {
    height: '15%',
    fontSize: 30,
    paddingTop: '5%',
    fontFamily: 'Ocean',
    color: '#da70d6',
  },
  categoria: {
    width: '35%',
    position: 'absolute',
    aspectRatio: 1,
  },
})

export default styles
