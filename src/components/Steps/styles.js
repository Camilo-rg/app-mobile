import { Dimensions, StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
    container: {
        padding: 0,
    },
    track: {
        flexDirection: 'row',
        height: 4,
        backgroundColor: '#E0E0E0',
        borderRadius: 2,
        marginBottom: 10,
    },
    step: {
        height: '100%',
        backgroundColor: '#4CAF50',
    },
    circles: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 10,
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
    circleText: {
        color: '#FFF',
        fontWeight: 'bold',
    },
    stepLabel: {
        marginTop: 5,
        fontSize: 12,
        textAlign: 'center',
        color: '#555',
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 5,
    },
})
