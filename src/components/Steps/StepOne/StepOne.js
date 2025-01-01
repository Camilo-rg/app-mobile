import DateTimePicker from '@react-native-community/datetimepicker'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'

import ImgPicker from '../../ImgPicker/ImgPicker'
import { useDate } from '../../../hooks/useDate'

import { styles } from './styles'
import Dates from '../../Dates/Dates'

export const StepOne = ({ values, errors, touched, handleChange, handleBlur }) => {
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
            <Dates
                value={values.birthDate}
                handleChange={date => handleChange('birthDate')(date)}
                styles={styles}
            />
        </View>
    )
}

export default StepOne
