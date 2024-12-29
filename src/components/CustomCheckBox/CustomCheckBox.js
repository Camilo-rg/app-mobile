import React from 'react'
import { View, TextInput } from 'react-native'
import { CheckBox } from 'react-native-elements'

import { styles } from './Styles'

const CustomCheckbox = ({
    title,
    isChecked,
    description,
    handleChange,
    handleBlur,
    error,
    touched,
    name,
    descriptionName,
}) => (
    <View style={styles.container}>
        {/* CheckBox */}
        <CheckBox
            checked={isChecked}
            title={title}
            onPress={() =>
                handleChange({
                    target: {
                        name,
                        value: !isChecked,
                    },
                })
            }
            checkedColor='green'
        />

        {/* Description TextInput */}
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
                {error && touched && <Text style={styles.error}>{error}</Text>}
            </View>
        )}
    </View>
)

export default CustomCheckbox
