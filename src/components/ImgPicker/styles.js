import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
    image: {
        width: 200,
        height: 200,
        borderRadius: 100,
        resizeMode: 'cover',
    },
    card: {
        width: 200,
        height: 200,
        display: 'flex',
        borderRadius: 100,
        marginBottom: 50,
        alignItems: 'center',
        marginInline: 'auto',
        justifyContent: 'center',
        backgroundColor: 'rgba(0, 191, 255, 0.47)',
    },
    icon: {
        width: 200,
        height: 200,
        padding: 45,
        borderRadius: 100,
        marginInline: 'auto',
        color: 'rgba(0, 191, 255, 0.47)',
        backgroundColor: 'rgba(255, 255, 255, 0.89)',
    },

    closeIcon: {
        right: 0,
        padding: 10,
        fontSize: 24,
        color: 'white',
        borderRadius: 100,
        position: 'absolute',
        backgroundColor: 'rgba(0, 191, 255, 0.47)',
    },
})
