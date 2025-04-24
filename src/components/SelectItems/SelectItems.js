import { Text, View } from 'react-native'
import Select from 'react-native-picker-select'

export const SelectItems = ({ ...props }) => {
    const { styles, title, data, setFieldValue, setFieldTouched, name, value } =
        props

    const formattedData =
        data?.map(item => {
            return {
                label: item.label,
                value: item.value,
            }
        }) ?? []

    const handleValueChange = value => {
        setFieldValue(name, value)
        setFieldTouched(name, false)
    }

    return (
        <View>
            <Text style={styles.label}>{title}</Text>
            <Select
                style={styles.input}
                value={value}
                onValueChange={handleValueChange}
                items={formattedData}
                placeholder={{ label: 'Select an option...', value: null }}
            />
        </View>
    )
}

export default SelectItems
