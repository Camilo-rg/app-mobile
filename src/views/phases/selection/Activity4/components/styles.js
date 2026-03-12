import { StyleSheet } from 'react-native'

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerContainer: {
    flex: 0.95,
    justifyContent: 'space-between',
    flexDirection: 'row',
    width: '92%',
  },
  activityContainer: {
    flex: 0.82,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    borderRadius: 30,
  },
  familyContainer: {
    flex: 1,
    marginRight: 30,
    position: 'relative',
  },
  familyImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  familyMemberOverlay: {
    position: 'absolute',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    padding: 4,
    borderRadius: 4,
    alignItems: 'center',
    borderColor: '#000', // Color del borde negro
    borderWidth: 1, // Grosor del borde
  },
  correctSelection: {
    backgroundColor: '#8BC34A',
  },
  incorrectSelection: {
    backgroundColor: '#FF5252',
  },
  memberLabel: {
    fontSize: 15,
    color: '#333',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  enunciadosContainer: {
    flex: 0.5,
    alignItems: 'flex-start',
  },
  enunciadoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  title: {
    fontSize: 30,
    fontFamily: 'akaju',
    color: '#1e47ceff',
    textShadowColor: 'rgba(0,0,0,0.18)', // Sombra sutil negra
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  enunciadoButton: {
    padding: 10,
    backgroundColor: '#DDD',
    borderRadius: 10,
    alignItems: 'center',
    flex: 1,
  },
  selectedEnunciado: {
    borderWidth: 2,
    borderColor: '#000',
  },
  enunciadoText: {
    fontSize: 14,
  },
  bocinaIcon: {
    marginLeft: 10,
    marginRight: 10,
  },
  errorCounter: {
    position: 'absolute',
    bottom: 0,
    left: 20,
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
  },
  blurPuntaje: {
    flex: 0.15,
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
    color: '#06AED5',
  },
  txtpuntaje: {
    fontSize: 25,
    fontFamily: 'ocean',
    color: '#1e47ceff',
    textShadowColor: 'rgba(0,0,0,0.18)', // Sombra sutil negra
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
})

export default styles
