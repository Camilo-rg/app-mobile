import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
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
    contenedorIzq: {
        flex: 1,
        zIndex: 2,
        position: 'relative',
    },
    contenedorDer: {
        flex: 0.5,
        alignItems: 'center',
        flexWrap: 'wrap',
        alignContent: 'space-around',
        pointerEvents: 'box-none',
    },

    filaDeImagenes: {
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        width: '90%',
        height: 220,
        marginTop: 10,
        gap: 6,


    },
    imageContainer: {
        display: 'flex',
        justifyContent: 'center',
        width: 100,
        height: 100,
        alignItems: 'center',
        marginTop: 10,
    },
    image: {
        width: 50,
        height: 50,
        borderRadius: 8,
        resizeMode: 'contain',
        borderWidth: 2,
        borderColor: '#b8860b',
        marginTop: 4,
    },
    imageBocina: {
        width: 30,
        height: 30,
        resizeMode: 'contain',
        marginTop: 4,
    },
    viewInstru2: {
        flexDirection: 'row',
        marginLeft: 20,
    },
    blurPuntaje: {
        flex: 0.2,
        overflow: 'hidden',
        borderRadius: 30,
        alignItems: 'center',
    },
    viewScore: {
        alignItems: 'center',
        width: '50%',
        borderRadius: 20,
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
    sampleSlot: {
        alignItems: 'center',
        margin: 10,
        flexDirection: 'row',
    },
    dropZoneContainer: {
        //backgroundColor: 'transparent',
        padding: 10,
        pointerEvents: 'box-none',
    },
    dropZone: {
        width: 50,
        height: 50,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#b8860b',
        marginTop: 4,
        marginRight: 10,
        backgroundColor: 'rgba(255,0,0,0.3)',
    },
})