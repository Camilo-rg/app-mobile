import { Dimensions, StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
    step: { height: 8, backgroundColor: 'green' },
    circleText: { color: 'white', fontWeight: 'bold' },
    circles: { flexDirection: 'row', justifyContent: 'space-between' },
    track: {
        flexDirection: 'row',
        height: 8,
        backgroundColor: '#E0E0E0',
        borderRadius: 2,
        marginBottom: 10,
    },
    circleContainer: {
        alignItems: 'center',
        width: Dimensions.get('screen').width / 6,
    },
    circle: {
        width: 30,
        height: 30,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
    },
})
