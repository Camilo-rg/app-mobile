import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
    avatarContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },

    container: {
        flex: 0.8,
        paddingInline: 50,
        justifyContent: 'center',
    },
    label: {
        fontSize: 16,
        color: '#333',
        fontWeight: 600,
        marginBottom: 10,
        marginTop: 0,
    },
    input: {
        fontSize: 16,
        borderRadius: 30,
        marginBottom: 10,
        height: 40,
        borderColor: '#ddd',
        backgroundColor: '#fff',
        textAlign: 'center',
    },
    datePicker: {
        height: 40,
        borderRadius: 25,
        backgroundColor: '#fff',
        alignItems: 'center',
    },
    dateText: {
        fontSize: 16,
        color: '#555',
        marginVertical: 'auto',
    },
    error: {
        color: 'red',
    },
})
