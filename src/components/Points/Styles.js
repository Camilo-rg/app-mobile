import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    blurPuntaje: {
        flex: .2,
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    txtPuntajeInterno: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#06AED5',
    },
    txtpuntaje: {
        fontSize: 24,
        fontFamily: 'Ocean',
        color: '#06AED5',
    },
    estampillas: {
        width: 55,
        height: 55,
        resizeMode: 'stretch',
    },
    viewScore: {
        alignItems: 'center',
        width: '50%',
        borderRadius: 20,
    },
})