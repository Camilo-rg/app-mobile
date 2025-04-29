import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'space-between',
    },
    header: { paddingTop: 40, backgroundColor: 'rgba(0, 191, 255, 0.8)' },
    headerContent: {
        padding: 30,
        alignItems: 'center',
    },
    avatar: {
        width: 130,
        height: 130,
        borderRadius: 63,
        borderWidth: 4,
        borderColor: 'white',
        marginBottom: 5,
    },
    name: {
        fontSize: 40,
        color: '#FFFFFF',
        fontFamily: 'Ocean',
    },
})
