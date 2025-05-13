import { ScrollView, Text, TextInput, View } from 'react-native'

import CustomCheckbox from '../../CustomCheckBox/CustomCheckBox'

import { useIntl } from '../../../hooks/useIntl'
import { CheckBox } from 'react-native-elements'
import { ErrorMessages } from '../../ErrorMessage'

import { styles } from './styles'

export const StepThree = ({ ...props }) => {
    const { formatMessage } = useIntl()
    const { values, handleChange, handleBlur, errors, touched } = props

    const stepThree = styles => {
        // Convertir los values en un array de objetos para mapear
        const checkboxFields = [
            {
                title: formatMessage({ id: 'text.intelligenceTest' }),
                field: 'intelligenceTest',
                descriptionName: 'intelligenceTest.description',
            },
            {
                title: formatMessage({ id: 'text.presentsPsychiatricDiagnosis' }),
                field: 'presentsPsychiatricDiagnosis',
                descriptionName: 'presentsPsychiatricDiagnosis.description',
            },
            {
                title: formatMessage({ id: 'text.presentsNeurologicalDiagnosis' }),
                field: 'presentsNeurologicalDiagnosis',
                descriptionName: 'presentsNeurologicalDiagnosis.description',
            },
            {
                title: formatMessage({ id: 'text.useMedications' }),
                field: 'useMedications',
                descriptionName: [
                    {
                        placeholder: 'useMedications.dosage',
                        description: 'useMedications.dosage',
                        title: formatMessage({ id: 'text.dosage' }),
                    },
                    {
                        placeholder: 'useMedications.timeUsing',
                        description: 'useMedications.timeUsing',
                        title: formatMessage({ id: 'text.timeUsing' }),
                    },
                    {
                        placeholder: 'useMedications.whichOnes',
                        description: 'useMedications.whichOnes',
                        title: formatMessage({ id: 'text.whichOnes' }),
                    },
                ],
            },
        ]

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
                    <ErrorMessages
                        style={styles.error}
                        message={errors.comorbidity}
                    />
                )}

                {checkboxFields.map((item, index) => (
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
