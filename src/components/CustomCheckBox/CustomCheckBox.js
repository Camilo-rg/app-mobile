import { View, TextInput } from 'react-native'
import { CheckBox } from 'react-native-elements'

import { ErrorMessages } from '../ErrorMessage'

import { styles } from './Styles'

const CustomCheckbox = ({ ...props }) => {
    const {
        title,
        isChecked,
        description,
        handleChange,
        handleBlur,
        error,
        touched,
        name,
        descriptionName,
    } = props

    const handleOnPress = () =>
        handleChange({
            target: {
                name,
                value: !isChecked,
            },
        })

    return (
        <View style={styles.container}>
            <CheckBox
                checked={isChecked}
                title={title}
                onPress={handleOnPress}
                checkedColor='green'
            />
            {isChecked && (
                <View>
                    <TextInput
                        style={styles.textArea}
                        placeholder={`Describe: ${title}`}
                        multiline
                        value={description}
                        onChangeText={handleChange(descriptionName)}
                        onBlur={handleBlur(descriptionName)}
                    />
                    {touched && (
                        <ErrorMessages style={styles.error} message={error} />
                    )}
                </View>
            )}
        </View>
    )
}

export default CustomCheckbox
