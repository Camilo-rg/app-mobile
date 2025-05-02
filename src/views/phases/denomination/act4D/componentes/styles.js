import { StyleSheet } from 'react-native'

//region PLANTILLA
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
    innerContainer: {
        flex: 0.96,
        justifyContent: 'space-between',
        flexDirection: 'row',
        width: '95%',
    },
    contenedorActividad: {
        flex: 0.8,
        backgroundColor: '#fff',
        borderRadius: 20,
        borderStyle: 'dashed',
        borderWidth: 2,
        borderColor: '#5f9ea0',
    },
    blurPuntaje: {
        flex: 0.17,
        overflow: 'hidden',
        borderRadius: 30,
        alignItems: 'center',
        borderStyle: 'dashed',
        borderWidth: 2,
        borderColor: '#5f9ea0',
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
        zIndex: 3,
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

    celebracionContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
    },
    textoCelebracion: {
        fontSize: 40,
        fontFamily: 'Akaju',
        color: '#da70d6',
        textAlign: 'center',
        marginTop: -50,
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
    contenedorJuego: {
        flex: 1,
        borderRadius: 20,
        overflow: 'visible',
    },
    saraDropZone: {
        position: 'absolute',
    },
    sara: {
        height: '100%',
        width: '100%',
        zIndex: 0,
        resizeMode: 'contain',
    },
    closet: {
        position: 'absolute',
        resizeMode: 'contain',
    },
    sobre: {
        height: 60,
        width: 80,
        resizeMode: 'stretch',
    },

    ropaDragZone: {
        zIndex: 1,
        position: 'absolute',
    },

    ropa: {
        width: '100%',
        height: '100%',
    },
})

export default styles
