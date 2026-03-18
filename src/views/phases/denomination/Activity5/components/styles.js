import { StyleSheet } from 'react-native'

const styles = StyleSheet.create({
  opcionIncorrecta: {
    backgroundColor: 'red',
  },
  opcionOculta: {
    opacity: 0, // Ocultar opción incorrecta
  },
  background: { flex: 1, resizeMode: 'cover', justifyContent: 'center' },
  tableContainer: {
    flexDirection: 'row', // Alineación horizontal de los elementos dentro del contenedor
    justifyContent: 'center', // Centra los elementos horizontalmente
    alignItems: 'center', // Centra los elementos verticalmente
    marginBottom: -10, // Margen inferior para separar de otros elementos
    position: 'relative', // Permite posicionar el objeto de manera absoluta dentro de este contenedor
  },
  mesa: { width: 240, height: 100, resizeMode: 'contain' }, // Reducido el tamaño de la mesa
  objeto: { width: 50, height: 50, borderRadius: 30 }, // Reducido el tamaño del objeto
  nameActi: {
    fontSize: 30,
    fontFamily: 'akaju',
    color: '#5f4e4eff',
    textAlign: 'left',
    marginTop: -10,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 10,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerContainer: {
    flex: 0.95,
    flexDirection: 'row',
    width: '95%',
    justifyContent: 'space-between',
  },
  contenedorActividad: {
    flex: 0.82,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  blurPuntaje: {
    flex: 0.16,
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
    color: '#5f4e4eff',
  },
  txtpuntaje: {
    fontSize: 21,
    fontFamily: 'ocean',
    color: '#5f4e4eff',
    margin: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 10,
  },
  instrucciones: {
    textAlign: 'center',
    fontSize: 16, // Reducido el tamaño de fuente
    color: '#34495e',
    marginBottom: 20,
    paddingHorizontal: 70,
    marginTop: 10,
  },
  nivelContainer: {
    position: 'absolute',
    top: 60,
    left: 5,
    backgroundColor: '#f1c40f',
    padding: 4,
    borderRadius: 5,
  },
  nivelErrores: {
    position: 'absolute',
    top: 60,
    right: 5,
    backgroundColor: '#e74c3c',
    padding: 4,
    borderRadius: 5,
  },
  nivelTexto: { fontSize: 20, color: '#fff' },
  opcionesContainer: {
    marginVertical: 8,
    padding: 0,
    marginTop: 20,
    flexDirection: 'row', // Alineación horizontal de los elementos
    flexWrap: 'wrap', // Permite que los elementos se envuelvan en múltiples filas
    justifyContent: 'space-between', // Espaciado entre columnas
  },
  opcion: { marginHorizontal: 10 },
  bocinaContainer: { marginBottom: 5 },
  titulo: {
    fontSize: 14, // Reducido el tamaño de fuente del título
    textAlign: 'center',
  },
  opcionesGrid: {
    flexDirection: 'row', // Alineación horizontal de los elementos
    flexWrap: 'wrap', // Permite que los elementos se envuelvan en múltiples filas
    justifyContent: 'space-between', // Distribuye el espacio uniformemente entre los elementos
    alignItems: 'center',
    margin: 6,
    // Centra los elementos verticalmente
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
  botonOpcion: {
    backgroundColor: '#e67e22',
    padding: 5,
    margin: 2,
    borderRadius: 5,
    flex: 1,
    minWidth: '45%', // Reducido el ancho mínimo para que se ajusten mejor
  },
  opcionTexto: {
    textAlign: 'center',
    color: '#fff',
    fontSize: 15, // Reducido el tamaño de fuente de la opción
  },
  opcionCorrecta: { backgroundColor: '#2ecc71' },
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
  bocinaImg: {
    width: 60,
    height: 60,
    position: 'absolute',
    top: 5,
    left: '2%',
    resizeMode: 'contain',
  },
})

export default styles
