import { Text, View } from 'react-native'
import Select from 'react-native-picker-select'

import { styles } from './styles'
import useIntl from '../../hooks/useIntl'
import { ErrorMessages } from '../ErrorMessage/ErrorMessage'

export const SelectItems = ({
  data,
  name,
  title,
  value,
  disabled,
  hasError,
  setFieldValue,
  setFieldTouched,
  keyTranslation,
}) => {
  const { formatMessage } = useIntl()

  const formattedData =
    data?.map(item => {
      return {
        label: item.label || item.municipality || item.gender,
        value: item.value || item?._id || item.gender,
        publicKey: item._id,
      }
    }) ?? []

  const handleValueChange = value => {
    setFieldValue(name, value)
    setFieldTouched(name, false)
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {formatMessage({ id: `${keyTranslation}.${title}` })}
      </Text>
      <View style={styles.selectItem}>
        <Select
          disabled={disabled}
          value={value}
          items={formattedData}
          onValueChange={handleValueChange}
          placeholder={{
            value: null,
            label: `${formatMessage({ id: 'placeHolder.selectOption' })}`,
          }}
        />
      </View>
      <ErrorMessages style={styles.error} message={hasError} />
    </View>
  )
}

export default SelectItems
