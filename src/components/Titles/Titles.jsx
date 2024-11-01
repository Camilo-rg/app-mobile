import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

export const Titles = ({ title }) => {
    console.log(styles)
    return (
        <View style={{ marginLeft: 40, alignSelf: 'flex-start' }}>
            <Text style={styles.instructions1}>{title}</Text>
        </View>
    )
}

export default Titles

export const styles = StyleSheet.create({
    instructions1: {
        fontSize: 30,
        fontFamily: 'Akaju',
        color: '#fafad2',
        textAlign: 'left',
    },
})
