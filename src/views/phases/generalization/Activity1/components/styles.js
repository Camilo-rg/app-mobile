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
    fontFamily: 'akaju',
    color: '#69a9e6ff',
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
    color: '#69a9e6ff',
  },
  txtpuntaje: {
    fontSize: 24,
    fontFamily: 'ocean',
    color: '#69a9e6ff',
    textShadowColor: 'rgba(0,0,0,0.75)', // Sombra sutil negra
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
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
  questionContainer: {
    width: '100%',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  imageOption: {
    width: 110,
    height: 110,
    margin: 10,
    resizeMode: 'contain',
  },
  imageContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    flexWrap: 'wrap',
    height: 'auto',
  },
  question: {
    fontFamily: 'ocean',
    textAlign: 'center',
  },
  header: {
    marginLeft: 40,
    alignSelf: 'flex-start',
  },
  smallImageOption: {
    width: 65,
    height: 65,
    margin: 10,
    resizeMode: 'contain',
  },
  smallImageContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '45%',
    flexWrap: 'wrap',
    height: 'auto',
  },
  disabledImage: {
    opacity: 0.5,
    borderWidth: 2,
    borderColor: 'gray',
  },
  celebrationContainer: {
    flex: 1,
    backgroundColor: '#F9F8FD',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  celebrationAnimation: {
    width: 300,
    height: 300,
    position: 'absolute',
  },
  congratsText: {
    fontSize: 32,
    color: '#FF6F61',
    textAlign: 'center',
    marginTop: 20,
    fontFamily: 'ocean',
  },
  subText: {
    fontSize: 20,
    color: '#555',
    textAlign: 'center',
    marginTop: 10,
    fontFamily: 'ocean',
  },
  borderCorrect: {
    borderWidth: 4,
    borderColor: '#00FF00',
    borderRadius: 10,
  },
  borderIncorrect: {
    borderWidth: 4,
    borderColor: '#FF0000',
    borderRadius: 10,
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
