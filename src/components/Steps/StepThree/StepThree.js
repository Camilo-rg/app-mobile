import { CheckBox, Text } from 'react-native-elements'
import { TextInput, View, Animated } from 'react-native'

import { ErrorMessages } from '../../ErrorMessage'
import CustomCheckbox from '../../CustomCheckBox/CustomCheckBox'

import { useIntl } from '../../../hooks/useIntl'
import { checkboxFields } from '../../../utils/functions/checkBoxField'

import { styles } from './styles'

export const StepThree = ({ values, handleChange, handleBlur, errors, touched }) => {
  const { formatMessage } = useIntl()
  const checks = checkboxFields({ formatMessage })
  const stepThree = (
    <View style={styles.container}>
      <View style={{ width: '100%' }}>
        <Text style={styles.label}>
          {formatMessage({ id: 'text.familyHistory' })}
        </Text>
        <TextInput
          style={styles.input}
          value={values.familyHistory}
          onChangeText={handleChange('familyHistory')}
          onBlur={handleBlur('familyHistory')}
          placeholder={formatMessage({ id: 'text.familyHistory' })}
        />
        <ErrorMessages message={errors.familyHistory} />
      </View>
      <View>
        <CheckBox
          checkedColor='green'
          checked={values.comorbidity}
          containerStyle={styles.check}
          title={formatMessage({ id: 'text.comorbidity' })}
          onPress={() =>
            handleChange({
              target: {
                name: 'comorbidity',
                value: !values.comorbidity,
              },
            })
          }
        />
        {errors?.comorbidity && touched?.comorbidity && (
          <ErrorMessages style={styles.error} message={errors.comorbidity} />
        )}
      </View>

      {checks.map((item, index) => (
        <CustomCheckbox
          key={index}
          title={item.title}
          isChecked={values[item.field]?.yes}
          description={values[item.field]?.description}
          name={`${item.field}.yes`}
          descriptionName={item.descriptionName}
          error={errors[item.field]}
          touched={touched[item.field]}
          handleBlur={handleBlur}
          handleChange={handleChange}
        />
      ))}
    </View>
  )

  return <Animated.ScrollView>{stepThree}</Animated.ScrollView>
}
export default StepThree
