import { Text, TextInput, View } from 'react-native'

import CustomCheckbox from '../../CustomCheckBox/CustomCheckBox'

import { styles } from '../styles'

export const StepTwo = ({ values, errors, touched, handleChange, handleBlur }) => {
    const {
        familyHistory,
        socioeconomicStratum,
        typeSchool,
        educationLevel,
        comorbidity,
    } = values

    return (
        <View>
            {/* Family History */}
            <Text style={styles.label}>Family History</Text>
            <TextInput
                style={styles.input}
                value={familyHistory}
                onChangeText={handleChange('familyHistory')}
                onBlur={handleBlur('familyHistory')}
            />
            {errors?.familyHistory && touched?.familyHistory && (
                <Text style={styles.error}>{errors.familyHistory}</Text>
            )}

            {/* Socioeconomic Stratum */}
            <Text style={styles.label}>Socioeconomic Stratum</Text>
            <TextInput
                style={styles.input}
                value={socioeconomicStratum}
                onChangeText={handleChange('socioeconomicStratum')}
                onBlur={handleBlur('socioeconomicStratum')}
            />
            {errors?.socioeconomicStratum && touched?.socioeconomicStratum && (
                <Text style={styles.error}>{errors.socioeconomicStratum}</Text>
            )}

            {/* Type of School */}
            <Text style={styles.label}>Type of School</Text>
            <TextInput
                style={styles.input}
                value={typeSchool}
                onChangeText={handleChange('typeSchool')}
                onBlur={handleBlur('typeSchool')}
            />
            {errors?.typeSchool && touched?.typeSchool && (
                <Text style={styles.error}>{errors.typeSchool}</Text>
            )}

            {/* Education Level */}
            <Text style={styles.label}>Education Level</Text>
            <TextInput
                style={styles.input}
                value={educationLevel}
                onChangeText={handleChange('educationLevel')}
                onBlur={handleBlur('educationLevel')}
            />
            {errors?.educationLevel && touched?.educationLevel && (
                <Text style={styles.error}>{errors.educationLevel}</Text>
            )}

            {/* Comorbidity */}
            <CustomCheckbox
                title='Comorbidity'
                isChecked={comorbidity}
                handleChange={handleChange('comorbidity')}
            />
            {errors?.comorbidity && touched?.comorbidity && (
                <Text style={styles.error}>{errors.comorbidity}</Text>
            )}
        </View>
    )
}

export default StepTwo
