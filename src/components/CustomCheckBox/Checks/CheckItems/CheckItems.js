import { View } from 'react-native-animatable'
import { ErrorMessages } from '../../../ErrorMessage'
import { TextInput } from 'react-native-gesture-handler'

import { styles } from './style'

export const CheckItems = ({ ...props }) => {
    const {
        touched,
        title,
        value,
        descriptionName,
        error,
        handleChange,
        handleBlur,
    } = props

    return (
        <View>
            <TextInput
                multiline
                value={value}
                style={styles.textArea}
                placeholder={`Describe: ${title}`}
                onBlur={handleBlur(descriptionName)}
                onChangeText={handleChange(descriptionName)}
            />
            {touched && <ErrorMessages style={styles.errorInput} message={error} />}
        </View>
    )
}

export default CheckItems
