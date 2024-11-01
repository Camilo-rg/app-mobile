import { BlurView } from 'expo-blur'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import * as Animatable from 'react-native-animatable'

export const Points = () => {
    const animaciones = {
        animation: 'rotate',
        duration: 3000,
        easing: 'linear',
        iterationCount: 'infinite',
    }
    return (
        <BlurView intensity={200} style={styles.blurPuntaje}>
            <View>
                <Text style={styles.txtpuntaje}>PUNTAJE</Text>
            </View>
            <View style={styles.viewScore}>
                <Text style={{ fontSize: 40 }}>0</Text>
            </View>
            <View style={{ flexDirection: 'row' }}>
                <View>
                    <Animatable.Image
                        {...animaciones}
                        style={styles.estampillas}
                        source={require('../../assets/estampillas/estampillaAmarilla.png')}
                    />
                </View>
                <View style={{ alignSelf: 'flex-end', flexDirection: 'row' }}>
                    <Text style={styles.txtPuntajeInterno}> x </Text>
                    <Text style={styles.txtPuntajeInterno}>0</Text>
                </View>
            </View>
            <View style={{ flexDirection: 'row' }}>
                <View>
                    <Animatable.Image
                        {...animaciones}
                        style={styles.estampillas}
                        source={require('../../assets/estampillas/estampillaAzul.png')}
                    />
                </View>
                <View style={{ alignSelf: 'flex-end', flexDirection: 'row' }}>
                    <Text style={styles.txtPuntajeInterno}> x </Text>
                    <Text style={styles.txtPuntajeInterno}>0</Text>
                </View>
            </View>
            <View style={{ flexDirection: 'row' }}>
                <View>
                    <Animatable.Image
                        {...animaciones}
                        style={styles.estampillas}
                        source={require('../../assets/estampillas/estampillaMorada.png')}
                    />
                </View>
                <View style={{ alignSelf: 'flex-end', flexDirection: 'row' }}>
                    <Text style={styles.txtPuntajeInterno}> x </Text>
                    <Text style={styles.txtPuntajeInterno}>0</Text>
                </View>
            </View>
        </BlurView>
    )
}

export default Points

const styles = StyleSheet.create({
    blurPuntaje: {
        flex: 0.2,
        overflow: 'hidden',
        borderRadius: 30,
        alignItems: 'center',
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
        margin: 20,
    },
    estampillas: {
        width: 55,
        height: 55,
        resizeMode: 'stretch',
    },
})
