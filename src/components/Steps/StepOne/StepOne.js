import DateTimePicker from '@react-native-community/datetimepicker'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'

import ImgPicker from '../../ImgPicker/ImgPicker'
import { useDate } from '../../../hooks/useDate'

import { styles } from './styles'

export const StepOne = ({ values, errors, touched, handleChange, handleBlur }) => {
    const initialDate = new Date(2020, 1, 8)
    const minimumDate = new Date(2000, 0, 1)

    const { date, showPicker, handleDateChange, openPicker } = useDate(initialDate)

    return (
        <View style={styles.container}>
            <ImgPicker
                value={values.avatar}
                handleChange={newImageUri => handleChange('avatar')(newImageUri)}
            />
            {errors.avatar && touched.avatar && (
                <Text style={styles.error}>{errors.avatar}</Text>
            )}
            <Text style={styles.label}>Name</Text>
            <TextInput
                value={values.name}
                style={styles.input}
                placeholder='Enter your name'
                onChangeText={handleChange('name')}
                onBlur={handleBlur('name')}
            />
            {errors.name && touched.name && (
                <Text style={styles.error}>{errors.name}</Text>
            )}
            <Text style={styles.label}>Birthdate</Text>
            <TouchableOpacity onPress={openPicker} style={styles.datePicker}>
                <Text style={styles.dateText}>{date.toDateString()}</Text>
            </TouchableOpacity>
            {showPicker && (
                <DateTimePicker
                    mode='date'
                    value={date}
                    display='spinner'
                    minimumDate={minimumDate}
                    onChange={handleChange('birthdate')}
                />
            )}
        </View>
    )
}

export default StepOne
