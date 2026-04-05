import { Text, TouchableOpacity, View } from 'react-native'
import DateTimePicker from '@react-native-community/datetimepicker'

import useIntl from '../../hooks/useIntl'
import { useDate } from '../../hooks/useDate'
import {
  getMaximumDate,
  getMinimumDate,
  getDateFromValue,
} from '../../utils/functions/dates'

export const Dates = ({ value, styles, handleChange }) => {
  const { formatMessage } = useIntl(DateTimePicker)

  const maximumDate = getMaximumDate()

  const minimumDate = getMinimumDate()

  const initialDate = getDateFromValue(value)

  const { date, showPicker, handleDateChange, openPicker } = useDate(initialDate, {
    handleChange,
  })

  return (
    <View style={styles.dateContainer}>
      <Text style={styles.label}>{formatMessage({ id: 'text.birthDate' })}</Text>
      <TouchableOpacity onPress={openPicker} style={styles.datePicker}>
        <Text style={styles.dateText}>
          {value || date.toLocaleDateString('en-US')}
        </Text>
      </TouchableOpacity>
      {showPicker && (
        <DateTimePicker
          mode='date'
          value={date}
          display='spinner'
          minimumDate={minimumDate}
          maximumDate={maximumDate}
          onChange={handleDateChange}
        />
      )}
    </View>
  )
}

export default Dates
