import React, { useEffect } from 'react'
import { StyleSheet, TouchableOpacity } from 'react-native'
import * as Animatable from 'react-native-animatable'

const CapibaraScreen = ({ navigation }) => {
    // Siguiente pantalla después de un delay
    /*useEffect(() => {
      const timer = setTimeout(() => {
        navigation.navigate('Actividad1A');
      }, 3000);
  
      return () => clearTimeout(timer); // Limpieza al salir de la pantalla
    }, [navigation]);*/

    return (
        <TouchableOpacity
            style={styles.container}
            onPress={() => navigation.navigate('Fases')}
            activeOpacity={0.7}
        >
            <Animatable.Image
                animation='bounceInLeft'
                duration={2000}
                source={require('../../../assets/capibara.png')}
                style={styles.avatar}
            />
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFF',
    },
    avatar: {
        width: 300,
        height: 200,
        resizeMode: 'contain',
    },
    greetingText: {
        marginTop: 20,
        fontSize: 24,
    },
})

export default CapibaraScreen
