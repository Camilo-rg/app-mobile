import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
    avatarContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    image: {
        borderColor: 'red',
        width: 200,
        height: 200,
    },
    container: {
        padding: 20,
        borderRadius: 100,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 8,
        marginTop: 8,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 5,
        padding: 10,
        fontSize: 16,
        marginBottom: 10,
        backgroundColor: '#fff',
    },
    datePicker: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 5,
        padding: 10,
        marginBottom: 20,
        backgroundColor: '#fff',
        alignItems: 'center',
    },
    dateText: {
        fontSize: 16,
        color: '#555',
    },
    error: {
        color: 'red',
    },
})
