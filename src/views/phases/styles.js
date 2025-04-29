import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
    body: {
        flex: 0.95,
        alignItems: 'center',
        alignSelf: 'center',
        width: '85%',
        marginBottom: 50,
        backgroundColor: 'rgba(255, 232, 255,  0.5)',
        borderRadius: 20,
    },
    bodyContainer: {
        flex: 1,
        flexDirection: 'row',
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
        /* shadowOpacity: 0.5,
        shadowOffset: {
            height: 2,
            width: -2,
        },
        elevation: 10, */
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
})
