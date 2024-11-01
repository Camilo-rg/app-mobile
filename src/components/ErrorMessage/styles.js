import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 8,
        borderRadius: 4,
        marginVertical: 4,
    },
    icon: {
        marginRight: 4,
        fontSize: 16,
    },
    message: {
        color: '#d32f2f', // Rojo para el texto del error
        fontWeight: 'bold',
        fontSize: 14,
    },
})
