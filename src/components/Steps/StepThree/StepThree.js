import { ScrollView, Text, TextInput, View } from 'react-native'

import CustomCheckbox from '../../CustomCheckBox/CustomCheckBox'

import { useIntl } from '../../../hooks/useIntl'
import { CheckBox } from 'react-native-elements'
import { ErrorMessages } from '../../ErrorMessage'

export const StepThree = ({ ...props }) => {
    const { formatMessage } = useIntl()
    const { values, handleChange, handleBlur, errors, touched, styles } = props

    const stepThree = () => (
        <>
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

            <CustomCheckbox
                title={formatMessage({
                    id: 'text.presentsPsychiatricDiagnosis',
                })}
                isChecked={values.presentsPsychiatricDiagnosis.yes}
                description={values.presentsPsychiatricDiagnosis.description}
                handleChange={handleChange}
                handleBlur={handleBlur}
                name='presentsPsychiatricDiagnosis.yes'
                descriptionName='presentsPsychiatricDiagnosis.description'
                error={errors.presentsPsychiatricDiagnosis?.description}
                touched={touched.presentsPsychiatricDiagnosis?.description}
            />

            <CustomCheckbox
                title={formatMessage({
                    id: 'text.presentsNeurologicalDiagnosis',
                })}
                isChecked={values.presentsNeurologicalDiagnosis.yes}
                description={values.presentsNeurologicalDiagnosis.description}
                handleChange={handleChange}
                handleBlur={handleBlur}
                name='presentsNeurologicalDiagnosis.yes'
                descriptionName='values.presentsNeurologicalDiagnosis.description'
                error={errors.presentsNeurologicalDiagnosis?.description}
                touched={touched.presentsNeurologicalDiagnosis?.description}
            />
            <CustomCheckbox
                title={formatMessage({
                    id: 'text.useMedications',
                })}
                isChecked={values.useMedications.yes}
                description={values.useMedications}
                handleChange={handleChange}
                handleBlur={handleBlur}
                name='useMedications.yes'
                descriptionName='values.useMedications.dosage'
                error={errors}
                touched={touched}
            />
        </>
    )

    return <ScrollView style={styles.list}>{stepThree()}</ScrollView>
}
export default StepThree
