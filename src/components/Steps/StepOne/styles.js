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
        marginTop: 20,
    },
    input: {
        fontSize: 16,
        borderRadius: 30,
        marginVertical: 10,
        padding: 20,
        borderColor: '#ddd',
        backgroundColor: '#fff',
    },
    datePicker: {
        borderRadius: 25,
        padding: 10,
        backgroundColor: '#fff',
        alignItems: 'center',
    },
    dateText: {
        fontSize: 20,
        color: '#555',
        fontWeight: 600,
    },
    error: {
        color: 'red',
    },
})
