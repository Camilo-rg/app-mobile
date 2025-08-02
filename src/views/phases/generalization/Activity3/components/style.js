import { StyleSheet } from 'react-native'

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF',
  },
  instructionDisplay: {
    position: 'absolute',
    top: 70,
    left: '22%',
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderRadius: 10,
    width: '40%',
    height: '8%',
    justifyContent: 'center',
  },
  instructionText: {
    color: 'white',
    fontSize: 20,
    textAlign: 'center',
  },
  instructions1: {
    fontSize: 30,
    fontFamily: 'Akaju',
    color: '#06AED5',
    textAlign: 'left',
    textShadowColor: 'rgba(0,0,0,0.8)', // Sombra sutil negra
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
    borderWidth: 4,
    borderColor: 'rgba(243, 150, 80, 1)',
  },
  fondoEscena: {
    flex: 1,
    borderRadius: 30,
    overflow: 'hidden',
  },
  tarroimg: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  blurPuntaje: {
    flex: 0.2,
    overflow: 'hidden',
    borderRadius: 30,
    alignItems: 'center',
    backgroundColor: 'rgba(252, 215, 121, 0.95)',
    borderWidth: 4,
    borderColor: 'rgba(243, 150, 80, 1)',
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
    textShadowColor: 'rgba(0,0,0,0.5)', // Sombra sutil negra
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  txtpuntaje: {
    fontSize: 24,
    fontFamily: 'Ocean',
    color: '#06AED5',
    margin: 20,
    textShadowColor: 'rgba(0,0,0,0.5)', // Sombra sutil negra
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
  header: {
    marginLeft: 40,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    marginBottom: 5,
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
    fontFamily: 'Ocean',
  },
  subText: {
    fontSize: 20,
    color: '#555',
    textAlign: 'center',
    marginTop: 10,
    fontFamily: 'Ocean',
  },
  celeOver: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 10,
  },
  arrowIndicator: {
    fontSize: 40,
    textAlign: 'center',
  },
})

export default styles
