import { Text, TextInput, View } from 'react-native'

import Dates from '../../Dates/Dates'
import ImgPicker from '../../ImgPicker/ImgPicker'
import { ErrorMessages } from '../../ErrorMessage'

import useIntl from '../../../hooks/useIntl'

import { styles } from './styles'

export const StepOne = ({ ...props }) => {
    const { formatMessage } = useIntl()
    const { values, errors, touched, handleChange, onBlur } = props

    console.log('StepOne values:', values)
    console.log('StepOne errors:', errors)
    console.log('StepOne touched:', touched)

    return (
        <View style={styles.container}>
            <ImgPicker
                value={values.avatar?.uri}
                handleChange={newImage => {
                    handleChange('avatar')(newImage)
                }}
            />
            {/*       {errors.avatar && (
                <ErrorMessages style={styles.error} message={errors.avatar} />
            )} */}
            <Text style={styles.label}>
                {formatMessage({ id: 'text.fullName' })}
            </Text>
            <TextInput
                value={values.name}
                style={styles.input}
                placeholder='Enter your name'
                onChangeText={handleChange('name')}
                onBlur={onBlur('name')}
            />
            {errors.name && touched.name && (
                <ErrorMessages style={styles.error} message={errors.name} />
            )}
            <Dates
                value={values.birthdate}
                handleChange={date => handleChange('birthdate')(date)}
                styles={styles}
            />
            {errors.birthdate && (
                <ErrorMessages style={styles.error} message={errors.birthdate} />
            )}
        </View>
    )
}

export default StepOne
