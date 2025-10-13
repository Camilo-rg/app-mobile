import { Text, View } from 'react-native'
import Select from 'react-native-picker-select'

import { styles } from './styles'

export const SelectItems = ({
  title,
  data,
  setFieldValue,
  setFieldTouched,
  name,
  value,
  disabled,
}) => {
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
      <Text style={styles.title}>{title}</Text>
      <View style={styles.selectItem}>
        <Select
          disabled={disabled}
          value={value}
          items={formattedData}
          onValueChange={handleValueChange}
          placeholder={{ label: 'Select an option...', value: null }}
        />
      </View>
    </View>
  )
}

export default SelectItems
