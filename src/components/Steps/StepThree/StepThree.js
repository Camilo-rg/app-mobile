import { Text, TextInput, View } from 'react-native'

export const StepThree = ({ formData, handleInputChange, styles }) => {
    return (
        <View>
            <Text>Socioeconomic Stratum</Text>
            <TextInput
                style={styles.input}
                value={formData.socioeconomicStratum}
                onChangeText={value =>
                    handleInputChange('socioeconomicStratum', value)
                }
            />
            <Text>Type of School</Text>
            <TextInput
                style={styles.input}
                value={formData.typeSchool}
                onChangeText={value => handleInputChange('typeSchool', value)}
            />
            <Text>Education Level</Text>
            <TextInput
                style={styles.input}
                value={formData.educationLevel}
                onChangeText={value => handleInputChange('educationLevel', value)}
            />
        </View>
    )
}

export default StepThree
