import { Text, TextInput, View } from 'react-native'

import Dates from '../../Dates/Dates'
import ImgPicker from '../../ImgPicker/ImgPicker'

import useIntl from '../../../hooks/useIntl'

import { styles } from './styles'

export const StepOne = ({ values, errors, touched, handleChange, handleBlur }) => {
    const { formatMessage } = useIntl()
    return (
        <View style={styles.container}>
            <ImgPicker
                value={values.avatar}
                handleChange={newImageUri => handleChange('avatar')(newImageUri)}
            />
            {errors.avatar && touched.avatar && (
                <Text style={styles.error}>{errors.avatar}</Text>
            )}
            <Text style={styles.label}>
                {formatMessage({ id: 'text.fullName' })}
            </Text>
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
