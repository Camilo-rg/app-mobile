import { useState } from 'react'
import { Image, StyleSheet, View } from 'react-native'

export const BoxImg = ({ imageUrl }) => (
    <Image source={imageUrl.img} style={styles.image} />
)

export default BoxImg

const styles = StyleSheet.create({
    image: {
        width: 50,
        height: 50,
        borderRadius: 8,
        resizeMode: 'contain',
        borderWidth: 2,
        borderColor: '#b8860b',
        marginTop: 4,
    },
})
