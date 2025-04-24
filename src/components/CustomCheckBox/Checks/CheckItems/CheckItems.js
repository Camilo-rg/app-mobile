import { View } from 'react-native-animatable'
import { styles } from './style'
import { TextInput } from 'react-native-gesture-handler'
import { ErrorMessages } from '../../../ErrorMessage'

export const CheckItems = ({ ...props }) => {
    const {
        touched,
        title,
        description,
        descriptionName,
        error,
        handleChange,
        handleBlur,
    } = props

    return (
        <View>
            <TextInput
                multiline
                value={description}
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
