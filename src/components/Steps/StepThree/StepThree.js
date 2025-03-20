import { ScrollView, Text, TextInput, View } from 'react-native'

import CustomCheckbox from '../../CustomCheckBox/CustomCheckBox'

import { useIntl } from '../../../hooks/useIntl'
import { CheckBox } from 'react-native-elements'
import { ErrorMessages } from '../../ErrorMessage'

export const StepThree = ({
    values,
    handleChange,
    handleBlur,
    errors,
    touched,
    styles,
}) => {
    const { formatMessage } = useIntl()
    return (
        <ScrollView style={styles.list}>
            {/* Family History */}
            <Text style={styles.label}>
                {formatMessage({ id: 'text.familyHistory' })}
            </Text>
            <TextInput
                style={styles.input}
                value={values.familyHistory}
                onChangeText={handleChange('familyHistory')}
                onBlur={handleBlur('familyHistory')}
            />
            <ErrorMessages message={errors.familyHistory} />

            {/* Comorbidity */}
            <CheckBox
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
            {/*Intelligence Test*/}
            <CustomCheckbox
                title={formatMessage({ id: 'text.intelligenceTest' })}
                isChecked={values.intelligenceTest.yes}
                description={values.intelligenceTest.description}
                handleChange={handleChange}
                handleBlur={handleBlur}
                name='intelligenceTest.yes'
                descriptionName='intelligenceTest.description'
                error={errors.presentsPsychiatricDiagnosis?.description}
                touched={touched.presentsPsychiatricDiagnosis?.description}
            />
            {/* Psychiatric Diagnosis */}
            <CustomCheckbox
                title={formatMessage({ id: 'text.presentsPsychiatricDiagnosis' })}
                isChecked={values.presentsPsychiatricDiagnosis.yes}
                description={values.presentsPsychiatricDiagnosis.description}
                handleChange={handleChange}
                handleBlur={handleBlur}
                name='presentsPsychiatricDiagnosis.yes'
                descriptionName='presentsPsychiatricDiagnosis.description'
                error={errors.presentsPsychiatricDiagnosis?.description}
                touched={touched.presentsPsychiatricDiagnosis?.description}
            />
            {/* Neurological Diagnosis */}
            <CustomCheckbox
                title={formatMessage({ id: 'text.presentsNeurologicalDiagnosis' })}
                isChecked={values.presentsNeurologicalDiagnosis.yes}
                description={values.presentsNeurologicalDiagnosis.description}
                handleChange={handleChange}
                handleBlur={handleBlur}
                name='presentsNeurologicalDiagnosis.yes'
                error={errors.presentsNeurologicalDiagnosis?.description}
                touched={touched.presentsNeurologicalDiagnosis?.description}
            />
        </ScrollView>
    )
}
export default StepThree
