import { StyleSheet } from 'react-native'

//region PLANTILLA
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    instructions1: {
        fontSize: 30,
        fontFamily: 'Akaju',
        color: '#dc143c',
        textAlign: 'left',
        textShadowColor: 'rgba(0, 0, 0, 0.2)',
        textShadowOffset: { width: 1, height: 2 },
        textShadowRadius: 10,
    },
    innerContainer: {
        //backgroundColor: 'gray',
        flex: 0.98,
        justifyContent: 'space-between',
        flexDirection: 'row',
        width: '92%',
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
        color: '#06AED5',
    },
    txtpuntaje: {
        fontSize: 24,
        fontFamily: 'Ocean',
        color: '#06AED5',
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

    //region JUEGO
    contenedorLibros: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderRadius: 20,
        overflow: 'hidden',
    },
    categoriasDropZone: {
        width: 150,
        height: 100,
        padding: 5,
        position: 'absolute',
    },
    categoriasImagen: {
        height: '100%',
        width: '70%',
        resizeMode: 'stretch',
    },

    librosDragZone: {
        width: 120,
        height: 100,
        position: 'absolute',
        // top: 100,
    },
    libros: {
        resizeMode: 'contain',
        height: '100%',
        width: '100%',
    },
})

export default styles
