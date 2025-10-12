import { CheckBox } from 'react-native-elements'
import { ScrollView, Text, TextInput, View } from 'react-native'

import { ErrorMessages } from '../../ErrorMessage'
import CustomCheckbox from '../../CustomCheckBox/CustomCheckBox'

import { useIntl } from '../../../hooks/useIntl'
import { checkboxFields } from '../../../utils/functions/checkBoxField'

import { styles } from './styles'

export const StepThree = ({ values, handleChange, handleBlur, errors, touched }) => {
  const { formatMessage } = useIntl()

  const checks = checkboxFields({ formatMessage })
  const stepThree = styles => {
    return (
      <View>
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

        <CheckBox
          containerStyle={styles.input}
          checked={values.comorbidity}
          title={formatMessage({ id: 'text.comorbidity' })}
          onPress={() =>
            handleChange({
              target: {
                name: 'comorbidity',
                value: !values.comorbidity,
              },
            })
          }
          checkedColor='green'
        />
        {errors?.comorbidity && touched?.comorbidity && (
          <ErrorMessages style={styles.error} message={errors.comorbidity} />
        )}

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
  }

  return (
    <View style={styles.container}>
      <ScrollView>{stepThree(styles)}</ScrollView>
    </View>
  )
}
export default StepThree
