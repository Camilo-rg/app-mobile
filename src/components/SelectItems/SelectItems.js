import { Text, View } from 'react-native'
import Select from 'react-native-picker-select'

import { styles } from './styles'

export const SelectItems = ({ ...props }) => {
    const { title, data, setFieldValue, setFieldTouched, name, value } = props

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
        <>
            <Text style={styles.title}>{title}</Text>
            <View style={styles.selectItem}>
                <Select
                    value={value}
                    items={formattedData}
                    onValueChange={handleValueChange}
                    placeholder={{ label: 'Select an option...', value: null }}
                />
            </View>
        </>
    )
}

export default SelectItems
