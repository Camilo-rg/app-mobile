import { View, TextInput } from 'react-native'
import { Text } from 'react-native-elements'

import { styles } from './Styles'
import ChecksValidations from './Checks/ChecksValidations'
import CheckItems from './Checks/CheckItems/CheckItems'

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
            <Text children={title} style={styles.checkboxText} />
            <ChecksValidations
                titleT='Si'
                titleF='No'
                isChecked={isChecked}
                handleOnPress={handleOnPress}
            />

            {isChecked ? (
                name === 'useMedications.yes' ? (
                    Object.entries(description).forEach(element => {
                        console.log(element)
                        return (
                            <CheckItems
                                title={element.flat(item => item)}
                                touched={touched}
                                handleBlur={handleBlur}
                                description={description}
                                handleChange={handleChange}
                                descriptionName={descriptionName}
                            />
                        )
                    })
                ) : (
                    <CheckItems
                        title={title}
                        touched={touched}
                        handleBlur={handleBlur}
                        description={description}
                        handleChange={handleChange}
                        descriptionName={descriptionName}
                    />
                )
            ) : (
                <></>
            )}
        </View>
    )
}

export default CustomCheckbox
