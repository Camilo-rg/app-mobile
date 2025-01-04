import { Text, View } from 'react-native'
import Select from 'react-native-picker-select'

export const SelectItems = ({ styles, handleChange, title, values, items }) => (
    <View>
        <Text style={styles.label}>{title}</Text>
        <Select
            style={styles.input}
            onValueChange={value => handleChange(values)(value)}
            items
        />
    </View>
)

export default SelectItems
