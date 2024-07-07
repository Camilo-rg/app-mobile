import React from 'react'
import { View, StyleSheet } from 'react-native'
import * as Animatable from 'react-native-animatable'

const LiquidAnimation = ({ color = 'red' }) => {
    return (
        <View style={styles.container}>
            <Animatable.View
                animation='wave'
                iterationCount='infinite'
                direction='alternate'
                easing='ease-in-out'
                style={[styles.wave, { backgroundColor: color }]}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        overflow: 'hidden',
    },
    wave: {
        width: '150%',
        height: '20%',
        position: 'absolute',
        top: '95%',
        left: '-20%',
        borderRadius: 50,
        transform: [{ scaleX: 2 }],
    },
})

export default LiquidAnimation
