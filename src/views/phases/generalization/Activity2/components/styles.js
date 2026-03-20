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
    fontSize: 27,
    fontFamily: 'akaju',
    color: '#5cac2dff',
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
    flexDirection: 'row',
    flex: 0.78,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    borderRadius: 30,
    alignContent: 'space-between',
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
    color: '#5cac2dff',
  },
  txtpuntaje: {
    fontSize: 24,
    fontFamily: 'ocean',
    color: '#5cac2dff',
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
  header: {
    marginLeft: 40,
    alignSelf: 'flex-start',
  },
  soundImage: {
    height: 40,
    width: 40,
  },
  animal: {
    height: 100,
    width: 100,
    resizeMode: 'contain',
  },
  gameContainer: {
    width: '100%',
    height: '100%',
    justifyContent: 'space-evenly',
  },
  gameContainerDraw: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  animalsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    maxWidth: '50%',
  },
  foodsContainer: {
    width: '50%',
    height: '80%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    alignContent: 'space-evenly',
    paddingVertical: 1,
    paddingHorizontal: 10,
  },
  foodItem: {
    width: '45%',
    marginVertical: 10,
    alignItems: 'center',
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
  gameArea: {
    flex: 1,
    width: '100%',
    justifyContent: 'space-evenly',
    height: '100%',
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
