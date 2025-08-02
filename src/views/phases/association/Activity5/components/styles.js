import { StyleSheet } from 'react-native'

//region STYLES
const styles = StyleSheet.create({
  container: {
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
  viewInstru2: {
    //borderWidth: 1,
    flex: 0.15,
    flexDirection: 'row',
    marginTop: 5,
  },
  innerContainer: {
    //backgroundColor: 'gray',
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
    overflow: 'hidden',
    //alignContent: 'space-between',
    /* borderStyle: 'dashed',
        borderWidth: 2,
        borderColor: '#5f9ea0', */
  },
  imageBocina: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
    marginStart: 10,
  },
  image: {
    width: '70%',
    height: '70%',
    //aspectRatio: 1,
    resizeMode: 'contain',
    //marginBottom: 10, // Espacio entre filas
    //marginHorizontal: '2.5%',
    /* borderRadius: 10,
        borderWidth: 2,
        borderColor: '#ff7f50',
        margin: 10, */
    //marginLeft: 20,
    //justifyContent: 'center',
    //alignContent: 'center',
  },
  imageContainer: {
    width: '24%', // Ajusta el ancho del contenedor de la imagen
    margin: '0.5%', // Agrega márgenes entre las imágenes
    aspectRatio: 1,
    marginLeft: '3%',
    alignItems: 'center',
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
    color: '#06AED5',
  },
  txtpuntaje: {
    fontSize: 24,
    fontFamily: 'Ocean',
    color: '#06AED5',
    margin: 20,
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
  mante: {
    width: '100%',
    height: '100%',
    resizeMode: 'stretch',
    //borderRadius: 63,
    //borderWidth: 4,
    //borderColor: 'white',
    //marginBottom: 5,
  },
  celebrationContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10, // Asegurarse de que se muestre por encima de otros elementos
  },
  congratsText: {
    fontSize: 30,
    color: '#FF6F61',
    textAlign: 'center',
    position: 'absolute', // Asegura que el texto se posicione sobre la animación
    top: '45%', // ubica en pantalla
    //transform: [{ translateX: -50 }], // Ajusta para centrar el texto con un valor de desplazamiento
    zIndex: 10,
    width: '100%',
    fontFamily: 'Ocean',
  },
  subText: {
    fontSize: 22,
    color: '#555',
    textAlign: 'center',
    //zIndex: 10,
    position: 'absolute',
    top: '60%',
    fontFamily: 'Ocean',
    width: '100%',
  },
})

export default styles
