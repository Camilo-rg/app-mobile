import React from 'react'
import { Text, TextInput, View, TouchableOpacity, StyleSheet } from 'react-native'
import DateTimePicker from '@react-native-community/datetimepicker'
import { useDate } from '../../../hooks/useDate'
import { styles } from './styles'
import ImgPicker from '../../ImgPicker/ImgPicker'
export const StepOne = ({ formData, handleInputChange }) => {
    const initialDate = new Date(2020, 1, 8)
    const minimumDate = new Date(2000, 0, 1)

    const { date, showPicker, handleDateChange, openPicker } = useDate(initialDate)

    return (
        <View style={styles.container}>
            <ImgPicker />
            <Text style={styles.label}>Name</Text>
            <TextInput
                style={styles.input}
                placeholder='Enter your name'
                value={formData.name}
                onChangeText={value => handleInputChange('name', value)}
            />

            <Text style={styles.label}>Birthdate</Text>
            <TouchableOpacity onPress={openPicker} style={styles.datePicker}>
                <Text style={styles.dateText}>{date.toDateString()}</Text>
            </TouchableOpacity>
            {showPicker && (
                <DateTimePicker
                    value={date}
                    mode='date'
                    display='spinner'
                    onChange={handleDateChange}
                    minimumDate={minimumDate}
                />
            )}
        </View>
    )
}

export default StepOne
