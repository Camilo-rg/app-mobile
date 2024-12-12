import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'

const CustomCheckbox = ({ title, checked, onPress }) => {
    return (
        <TouchableOpacity style={styles.checkboxContainer} onPress={onPress}>
            <View style={[styles.checkbox, checked && styles.checkedCheckbox]} />
            <Text style={styles.label}>{title}</Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    checkboxContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 10,
    },
    checkbox: {
        width: 20,
        height: 20,
        borderWidth: 1,
        borderColor: '#ccc',
        backgroundColor: '#fff',
        marginRight: 10,
    },
    checkedCheckbox: {
        backgroundColor: '#4caf50',
    },
    label: {
        fontSize: 16,
    },
})

export default CustomCheckbox
