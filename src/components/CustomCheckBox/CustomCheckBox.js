import { View, Text } from 'react-native'
//import { Text } from 'react-native-elements'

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
    touched,
    name,
    descriptionName,
    setFieldValue,
    values,
    errors,
  } = props
  const handleOnPress = value => {
    if (setFieldValue) {
      setFieldValue(`${name}.yes`, value)
    } else {
      handleChange({
        target: {
          name: `${name}.yes`,
          value,
        },
      })
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.checkboxText}>{title}</Text>
      <ChecksValidations
        titleT='Si'
        titleF='No'
        isChecked={isChecked}
        handleOnPress={handleOnPress}
      />

      {isChecked ? (
        Array.isArray(descriptionName) ? (
          descriptionName.map((item, index) => {
            const fieldPath = item.description.split('.')
            const val = fieldPath.reduce((obj, key) => obj?.[key], values)
            const errorKey = fieldPath[fieldPath.length - 1]
            return (
              <CheckItems
                key={index}
                title={item.title}
                descriptionName={item.description}
                handleChange={
                  setFieldValue
                    ? name => text => setFieldValue(name, text)
                    : handleChange
                }
                handleBlur={handleBlur}
                touched={touched?.[errorKey]}
                error={errors?.[errorKey]}
                value={val ?? ''}
              />
            )
          })
        ) : (
          <CheckItems
            title={title}
            touched={touched?.description}
            handleBlur={handleBlur}
            value={description ?? ''}
            descriptionName={descriptionName}
            handleChange={
              setFieldValue
                ? name => text => setFieldValue(name, text)
                : handleChange
            }
            error={errors?.description}
          />
        )
      ) : null}
    </View>
  )
}

export default CustomCheckbox
