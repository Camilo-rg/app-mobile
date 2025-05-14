import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    body: {
        flex: 0.95,
        alignItems: 'center',
        alignSelf: 'center',
        width: '85%',
        marginBottom: 50,
        backgroundColor: 'rgba(255, 232, 255,  0.5)',
        borderRadius: 20,
        justifyContent: 'space-evenly', // Espaciado uniforme entre filas
        paddingVertical: 20,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-around', // Espaciado uniforme entre tarjetas
        width: '100%',
        marginVertical: 10, // Espaciado entre filas
    },
    singleCardRow: {
        flexDirection: 'row',
        justifyContent: 'center', // Centrar la tarjeta única
        width: '100%',
        marginVertical: 10,
    },
    bodyContainer: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
    },
    menuBox: {
        backgroundColor: 'rgba(0, 191, 255, 0.7)',
        borderRadius: 20,
        width: 120,
        height: 130,
        alignItems: 'center',
        justifyContent: 'center',
        margin: 10,
        shadowColor: 'black',
        shadowOffset: {
            width: 5,
            height: 5,
        },
        shadowRadius: 10,
        shadowOpacity: 0.5,
        elevation: 10,
    },
    icon: {
        width: 100,
        height: 100,
        resizeMode: 'contain',
    },
    info: {
        fontSize: 17,
        color: 'black',
        textAlign: 'center',
    },
});