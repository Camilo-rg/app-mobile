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
        marginBottom: 5,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        marginBottom: 20,
        borderRadius: 5,
    },
    navigation: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
})
