import { View } from 'react-native'

import CustomCheckbox from '../../CustomCheckBox/CustomCheckBox'

import { useIntl } from '../../../hooks/useIntl'

export const StepThree = ({ values, handleChange, handleBlur, errors, touched }) => {
    const { formatMessage } = useIntl()
    return (
        <View>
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
                descriptionName='presentsNeurologicalDiagnosis.description'
                error={errors.presentsNeurologicalDiagnosis?.description}
                touched={touched.presentsNeurologicalDiagnosis?.description}
            />
        </View>
    )
}
export default StepThree
