import { Text, TextInput, View } from 'react-native'

import CustomCheckbox from '../../CustomCheckBox/CustomCheckBox'

export const StepTwo = ({ formData, handleInputChange, styles }) => {
    return (
        <View>
            <CustomCheckbox
                title='Comorbidity'
                checked={formData.comorbidity}
                onPress={() =>
                    handleInputChange('comorbidity', !formData.comorbidity)
                }
            />
            <Text style={styles.label}>Family History</Text>
            <TextInput
                style={styles.input}
                value={formData.familyHistory}
                onChangeText={value => handleInputChange('familyHistory', value)}
            />
            <CustomCheckbox
                title='Presents Psychiatric Diagnosis'
                checked={formData.presentsPsychiatricDiagnosis}
                onPress={() =>
                    handleInputChange(
                        'presentsPsychiatricDiagnosis',
                        !formData.presentsPsychiatricDiagnosis
                    )
                }
            />
            <CustomCheckbox
                title='Presents Neurological Diagnosis'
                checked={formData.presentsNeurologicalDiagnosis}
                onPress={() =>
                    handleInputChange(
                        'presentsNeurologicalDiagnosis',
                        !formData.presentsNeurologicalDiagnosis
                    )
                }
            />
            <CustomCheckbox
                title='Use Medications'
                checked={formData.useMedications}
                onPress={() =>
                    handleInputChange('useMedications', !formData.useMedications)
                }
            />
        </View>
    )
}

export default StepTwo
