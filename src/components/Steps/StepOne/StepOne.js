import { Text, TextInput, View } from 'react-native'

import Dates from '../../Dates/Dates'
import ImgPicker from '../../ImgPicker/ImgPicker'
import { ErrorMessages } from '../../ErrorMessage'

import useIntl from '../../../hooks/useIntl'

import { styles } from './styles'
import SelectItems from '../../SelectItems'
import { useQuery } from '../../../hooks/useQuery'
import api from '../../../api'

export const StepOne = ({ ...props }) => {
    const { formatMessage } = useIntl()
    const {
        values,
        errors,
        touched,
        handleChange,
        onBlur,
        setFieldValue,
        setFieldTouched,
    } = props

    const { data } = useQuery({ functionFetch: api.genders.getGenders })

    const payload = data.payload ?? []

    return (
        <View style={styles.container}>
            <ImgPicker
                value={values.avatar}
                handleChange={newImage => {
                    setFieldValue('avatar', newImage)
                }}
            />
            {/*  {errors.avatar && (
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
            <SelectItems
                title='Gender'
                data={payload}
                setFieldValue={setFieldValue}
                setFieldTouched={setFieldTouched}
                name='gender'
                value={values.gender}
            />
            {errors.gender && touched.gender && (
                <ErrorMessages style={styles.error} message={errors.gender} />
            )}

            <Dates
                value={values.birthDate}
                handleChange={date => handleChange('birthDate')(date)}
                styles={styles}
            />
            {errors.birthDate && (
                <ErrorMessages style={styles.error} message={errors.birthDate} />
            )}
        </View>
    )
}

export default StepOne
