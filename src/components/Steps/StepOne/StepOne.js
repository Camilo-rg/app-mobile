import { Text, TextInput, View, ScrollView } from 'react-native'

import Dates from '../../Dates/Dates'
import ImgPicker from '../../ImgPicker/ImgPicker'
import { ErrorMessages } from '../../ErrorMessage'

import useIntl from '../../../hooks/useIntl'

import api from '../../../api'
import { styles } from './styles'
import SelectItems from '../../SelectItems'
import { useQuery } from '../../../hooks/useQuery'

export const StepOne = ({
  values,
  errors,
  touched,
  handleChange,
  onBlur,
  setFieldValue,
  setFieldTouched,
}) => {
  const { formatMessage } = useIntl()

  const { data } = useQuery({ functionFetch: api.genders.getGenders })

  const payload = data.payload ?? []

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps='handled'
      showsVerticalScrollIndicator={false}
    >
      <ImgPicker
        value={values.avatar}
        handleChange={newImage => {
          setFieldValue('avatar', newImage)
        }}
      />
      {errors.avatar && (
        <ErrorMessages style={styles.error} message={errors.avatar} />
      )}
      <View style={{ flex: 1, width: '100%', borderWidth: 2, borderColor: 'red' }}>
        <Text style={styles.label}>{formatMessage({ id: 'text.fullName' })}</Text>
        <TextInput
          value={values.name}
          style={styles.input}
          placeholder='Juán Pérez García'
          onChangeText={handleChange('name')}
          onBlur={onBlur('name')}
        />
        {errors.name && touched.name && (
          <ErrorMessages style={styles.error} message={errors.name} />
        )}
        <SelectItems
          keyTranslation='text'
          title='gender'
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
    </ScrollView>
  )
}

export default StepOne
