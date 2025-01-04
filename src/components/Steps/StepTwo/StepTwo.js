import { CheckBox } from 'react-native-elements'
import { Text, TextInput, View } from 'react-native'

import SelectItems from '../../SelectItems'

import useIntl from '../../../hooks/useIntl'

import { styles } from '../styles'

export const StepTwo = ({ values, errors, touched, handleChange, handleBlur }) => {
    const { familyHistory, comorbidity } = values

    const { formatMessage } = useIntl()

    return (
        <View>
            {/* Family History */}
            <Text style={styles.label}>
                {formatMessage({ id: 'text.familyHistory' })}
            </Text>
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
            <SelectItems
                title={formatMessage({ id: 'text.socioeconomicStratum' })}
                values='socioeconomicStratum'
                styles={styles}
                handleChange={handleChange}
                onBlur={handleBlur}
            />
            {errors?.socioeconomicStratum && touched?.socioeconomicStratum && (
                <Text style={styles.error}>{errors.socioeconomicStratum}</Text>
            )}

            {/* Type of School */}
            <SelectItems
                styles={styles}
                title={formatMessage({ id: 'text.typeSchool' })}
                values={'typeSchool'}
                handleChange={handleChange}
                onBlur={handleBlur}
            />
            {errors?.typeSchool && touched?.typeSchool && (
                <Text style={styles.error}>{errors.typeSchool}</Text>
            )}

            {/* Education Level */}

            <SelectItems
                styles={styles}
                title={formatMessage({ id: 'text.educationLevel' })}
                values={'educationLevel'}
                handleChange={handleChange}
                onBlur={handleBlur}
            />
            {errors?.educationLevel && touched?.educationLevel && (
                <Text style={styles.error}>{errors.educationLevel}</Text>
            )}

            {/* Comorbidity */}
            <CheckBox
                checked={comorbidity}
                title={formatMessage({ id: 'text.comorbidity' })}
                onPress={() =>
                    handleChange({
                        target: {
                            name: 'comorbidity',
                            value: !comorbidity,
                        },
                    })
                }
                checkedColor='green'
            />
            {errors?.comorbidity && touched?.comorbidity && (
                <Text style={styles.error}>{errors.comorbidity}</Text>
            )}
        </View>
    )
}

export default StepTwo
