import { Text, TextInput, View } from 'react-native'

export const StepThree = ({ formData, handleInputChange, styles }) => {
    return (
        <View>
            <Text>Name</Text>
            <TextInput
                style={styles.input}
                value={formData.name}
                onChangeText={value => handleInputChange('name', value)}
            />
            <Text>Birth Date</Text>
            <TextInput
                style={styles.input}
                value={formData.birthDate}
                onChangeText={value => handleInputChange('birthDate', value)}
            />
            <Text>Avatar</Text>
            <TextInput
                style={styles.input}
                value={formData.avatar}
                onChangeText={value => handleInputChange('avatar', value)}
            />
        </View>
    )
}

export default StepThree
