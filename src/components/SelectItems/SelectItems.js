import { Text, View } from 'react-native'
import Select from 'react-native-picker-select'

export const SelectItems = ({ styles, title, data, setFieldValue, keys }) => {
    const formattedData =
        data?.map(item => ({
            label: item.label,
            value: item.value,
        })) || []

    return (
        <View>
            <Text style={styles.label}>{title}</Text>
            <Select
                style={styles.input}
                onValueChange={value => setFieldValue(keys, value)}
                items={formattedData}
                placeholder={{ label: 'Select an option...', value: null }}
            />
        </View>
    )
}

export default SelectItems
