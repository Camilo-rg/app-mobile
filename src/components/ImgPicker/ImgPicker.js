import { MaterialIcons } from '@expo/vector-icons'
import { Image, Text, TouchableOpacity, View } from 'react-native'

import { usePickImage } from '../../hooks/usePickImage'

import { styles } from './styles'

export const ImgPicker = ({ value, handleChange }) => {
    const { pickImage } = usePickImage()

    const handleImagePick = async () => {
        const selectedImage = await pickImage()
        if (selectedImage) handleChange(selectedImage)
    }

    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={handleImagePick}>
                <Text>
                    {value ? (
                        <Image source={{ uri: value }} style={styles.image} />
                    ) : (
                        <MaterialIcons
                            name='add-a-photo'
                            style={styles.icon}
                            size={100}
                        />
                    )}
                </Text>
            </TouchableOpacity>
        </View>
    )
}

export default ImgPicker
