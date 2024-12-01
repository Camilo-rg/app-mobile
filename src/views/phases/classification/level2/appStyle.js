import { StyleSheet } from 'react-native'

const styles = StyleSheet.create({
    containerModal: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    container: {
        //flex: 1,
        zIndex: 1,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        flexWrap: 'wrap',
        //resizeMode: 'cover',
        //borderWidth: 1,
    },
    innerContainer: {
        flex: 0.95,
        flexDirection: 'row',
        justifyContent: 'space-between',
        //position: 'absolute',
        width: '92%',
        //height: 'auto',
        //backgroundColor: 'white',
        marginLeft: 40,
        //padding: 10,
        //marginRight: 30,
        marginTop: 50,
        //borderWidth: 1,
    },
    activityContainer: {
        flex: 0.95,
        //alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        borderRadius: 30,
        marginEnd: 5,
    },
    modalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    alertContainer: {
        padding: 20,
        backgroundColor: 'white',
        borderRadius: 10,
        alignItems: 'center',
    },
    image: {
        width: 100,
        height: 100,
        marginBottom: 10,
    },
    alertText: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    text: {
        fontFamily: 'Akaju',
        fontSize: 30,
        color: '#5fcd87',
    },
    blurPuntaje: {
        flex: 0.25,
        overflow: 'hidden',
        borderRadius: 30,
        alignItems: 'center',
        /* borderStyle: 'dashed',
        borderWidth: 2,
        borderColor: '#5f9ea0', */
        marginStart: 15,
    },
    viewScore: {
        alignItems: 'center',
        borderWidth: 2,
        width: '50%',
        borderRadius: 20,
    },
    estampillas: {
        width: 55,
        height: 55,
        resizeMode: 'stretch',
    },
    txtPuntajeInterno: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#06AED5',
    },
    txtpuntaje: {
        fontSize: 25,
        fontFamily: 'Ocean',
        color: '#06AED5',
        margin: 20,
    },
})
export default styles
