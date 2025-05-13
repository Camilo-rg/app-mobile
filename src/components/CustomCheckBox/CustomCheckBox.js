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
    /*    console.log(title)
     */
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
                Array.isArray(descriptionName) ? (
                    descriptionName.map((item, index) => {
                        return (
                            <CheckItems
                                key={index}
                                title={item.title}
                                touched={touched}
                                handleBlur={handleBlur}
                                handleChange={handleChange}
                                descriptionName={item.description}
                                value={item.value}
                            />
                        )
                    })
                ) : (
                    <CheckItems
                        title={title}
                        touched={touched}
                        handleBlur={handleBlur}
                        description={description}
                        descriptionName={descriptionName}
                        handleChange={handleChange}
                    />
                )
            ) : null}
        </View>
    )
}

export default CustomCheckbox
