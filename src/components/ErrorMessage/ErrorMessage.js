import React from 'react'
import { View, Text } from 'react-native'

import { styles } from './styles'

export const ErrorMessages = ({ message }) =>
    message ? (
        <View style={styles.container}>
            <Text style={styles.icon}>❌</Text>
            <Text style={styles.message}>{message}</Text>
        </View>
    ) : null
