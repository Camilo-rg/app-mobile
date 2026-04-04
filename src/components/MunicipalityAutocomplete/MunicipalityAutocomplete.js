import { View, Text } from 'react-native'
import useIntl from '../../hooks/useIntl'
import Select from 'react-native-picker-select'
import { styles } from './styles'
import { ErrorMessages } from '../ErrorMessage/ErrorMessage'

export const MunicipalityAutocomplete = ({
  name, // nombre del campo en Formik → "municipality"
  value, // valor actual en Formik
  data = [], // array de municipios → municipalities?.payload
  setFieldValue, // setter de Formik
  setFieldTouched, // para marcar como tocado y activar validación
  hasError, // boolean: touched && errors
  errorMessage, // string: mensaje de error de Yup
}) => {
  const { formatMessage } = useIntl()

  const formattedData =
    data?.map(item => ({
      label: item?.subTitle || item?.municipality || item?.name || String(item),
      value: item?.subTitle || item?.municipality || item?.name || String(item),
    })) ?? []

  const handleValueChange = val => {
    setFieldValue(name, val)
    setFieldTouched && setFieldTouched(name, true)
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {formatMessage({ id: 'subTitle.municipality' })}
      </Text>
      <View style={[styles.item, hasError && { borderColor: 'red' }]}>
        <Select
          style={{
            inputIOS: styles.selectItem,
            inputAndroid: styles.selectItem,
          }}
          value={value}
          onValueChange={handleValueChange}
          items={formattedData}
          placeholder={{
            label: formatMessage({ id: 'placeHolder.selectOption' }),
            value: null,
          }}
          useNativeAndroidPickerStyle={false}
        />
      </View>
      {hasError && <ErrorMessages error={errorMessage} />}
    </View>
  )
}

export default MunicipalityAutocomplete
