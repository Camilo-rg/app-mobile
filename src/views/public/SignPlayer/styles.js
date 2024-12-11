import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    botonRegistro: {
        backgroundColor: '#525FE1',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 30,
    },
    input: {
        fontFamily: 'sans-serif',
        fontWeight: 'bold',
        fontSize: 30,
        textShadowColor: 'rgba(0, 0, 0, 0.5)',
        textShadowOffset: { width: 3, height: 3 },
        textShadowRadius: 10,
    },
    TextoBoton: {
        textAlign: 'center',
        color: 'white',
        fontSize: 20,
    },
    cajaTexto: {
        paddingVertical: 5,
        paddingHorizontal: 25,
        backgroundColor: '#CCCCCC40',
        borderRadius: 30,
        marginVertical: 10,
        justifyContent: 'center',
        width: 250,
    },
    tarjeta: {
        alignItems: 'center',
        margin: 20,
        backgroundColor: 'white',
        borderRadius: 20,
        width: '70%',
        padding: 20,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    section: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    paragraph: {
        fontSize: 15,
    },
    checkbox: {
        margin: 8,
    },
})
