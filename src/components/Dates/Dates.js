import { Text, TouchableOpacity, View } from 'react-native'
import DateTimePicker from '@react-native-community/datetimepicker'

import useIntl from '../../hooks/useIntl'
import { useDate } from '../../hooks/useDate'

export const Dates = ({ value, styles, handleChange }) => {
    const { formatMessage } = useIntl(DateTimePicker)
    const initialDate = value
        ? new Date(value.split('/').reverse().join('-'))
        : new Date(2020, 1, 8)
    const minimumDate = new Date(2000, 0, 1)
    const { date, showPicker, handleDateChange, openPicker } = useDate(initialDate)

    const handleDatePick = (event, selectedDate) => {
        handleDateChange(event, selectedDate)
        if (selectedDate) {
            const formattedDate = selectedDate
                .toLocaleDateString('en-GB')
                .replace(/\//g, '/')
            handleChange(formattedDate) // Actualiza la fecha formateada
        }
    }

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
                    onChange={handleDatePick}
                />
            )}
        </View>
    )
}

export default Dates
