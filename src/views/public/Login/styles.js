import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
    loginContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loginLogo: {
        width: 100,
        height: 100,
        borderRadius: 30,
    },
    loginContent: {
        margin: 20,
        backgroundColor: 'white',
        borderRadius: 20,
        width: '90%',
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
    loginInput: {
        paddingVertical: 20,
        backgroundColor: '#CCCCCC40',
        borderRadius: 30,
        marginVertical: 10,
    },
    loginContentButton: {
        alignItems: 'center',
    },
    loginButton: {
        backgroundColor: '#525FE1',
        borderRadius: 30,
        paddingVertical: 10,
        width: 150,
        marginTop: 20,
    },
    loginButtonText: {
        textAlign: 'center',
        color: 'black',
        fontSize: 20,
    },
    signup: {
        color: '#525FE1',
        marginTop: 10,
        textDecorationLine: 'underline',
        textAlign: 'center',
    },
    errorInput: {
        borderColor: 'red',
        borderWidth: 1,
    },
})
