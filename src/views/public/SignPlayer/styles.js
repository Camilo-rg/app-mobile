import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
    },
    content: {
        flex: 1,
        marginVertical: 2,
        justifyContent: 'space-around',
    },
    title: {
        marginTop: 80,
        marginBottom: 20,
        marginLeft: 50,
        fontFamily: 'Ocean',
        fontSize: 20,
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
    navigation: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    list: {
        overflow: 'scroll',
    },
    error: {
        color: 'red',
    },
})
