import React from 'react'
import { View, Text, TouchableOpacity } from 'react-native'

import { styles } from './Styles'
const CustomCheckbox = ({ title, checked, onPress }) => {
    return (
        <TouchableOpacity style={styles.checkboxContainer} onPress={onPress}>
            <View style={[styles.checkbox, checked && styles.checkedCheckbox]} />
            <Text style={styles.label}>{title}</Text>
        </TouchableOpacity>
    )
}

export default CustomCheckbox
