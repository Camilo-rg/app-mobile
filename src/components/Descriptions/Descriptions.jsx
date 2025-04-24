import React from 'react'
import { Image, StyleSheet, Text, View } from 'react-native'

export const Descriptions = ({ descriptions }) => {
    return (
        <View style={styles.descriptions}>
            <Text>{descriptions}</Text>
            <Image
                source={require('../../assets/bocina.png')}
                style={styles.imageBocina}
            />
        </View>
    )
}

export default Descriptions

const styles = StyleSheet.create({
    descriptions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 5,
        width: '90%',
    },
    imageBocina: {
        width: 20,
        height: 20,
        resizeMode: 'contain',
    },
})
