import { Dimensions, StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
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
        justifyContent: 'space-between',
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
        fontWeight: '600',
        color: '#333',
        marginBottom: 8,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 5,
        padding: 10,
        fontSize: 16,
        marginBottom: 20,
        backgroundColor: '#fff',
    },
    error: {
        borderColor: 'red',
        borderWidth: 1,
    },
})
