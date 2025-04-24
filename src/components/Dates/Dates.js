import { Text, TouchableOpacity, View } from 'react-native'
import DateTimePicker from '@react-native-community/datetimepicker'

import useIntl from '../../hooks/useIntl'
import { useDate } from '../../hooks/useDate'

export const Dates = ({ value, styles, handleChange }) => {
    const { formatMessage } = useIntl(DateTimePicker)

    const initialDate = value
        ? new Date(value.split('/').reverse().join('-'))
        : new Date(2020, 0, 1)

    const minimumDate = new Date(2019, 12)

    const { date, showPicker, handleDateChange, openPicker } = useDate(initialDate, {
        handleChange,
    })

    return (
        <View>
            <Text style={styles.label}>
                {formatMessage({ id: 'text.birthDate' })}
            </Text>
            <TouchableOpacity onPress={openPicker} style={styles.datePicker}>
                <Text style={styles.dateText}>
                    {value || date.toLocaleDateString('en-GB')}
                </Text>
            </TouchableOpacity>
            {showPicker && (
                <DateTimePicker
                    mode='date'
                    value={date}
                    display='spinner'
                    minimumDate={minimumDate}
                    onChange={handleDateChange}
                />
            )}
        </View>
    )
}

export default Dates
