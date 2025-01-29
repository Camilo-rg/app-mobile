import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
    container: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 20,
        paddingHorizontal: 10,
        backgroundColor: '#F5F5F5',
        borderRadius: 10,
        marginBottom: 60,
    },
    image: {
        width: 200,
        height: 200,
        resizeMode: 'cover',
        borderRadius: 10,
    },
    icon: {
        color: '#E0E0E0',
    },

    closeIcon: {
        bottom: 170,
        right: 30,
        color: '#E0E0E0',
        fontSize: 24,
        fontWeight: 'bold',
        backgroundColor: 'transparent',
    },
})
