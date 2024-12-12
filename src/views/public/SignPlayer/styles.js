import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
    },
    content: {
        flex: 1,
        marginVertical: 20,
    },
    title: {
        padding: 10,
        marginBottom: 10,
        marginInline: 'auto',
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
