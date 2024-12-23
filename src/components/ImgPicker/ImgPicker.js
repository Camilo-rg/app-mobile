import { MaterialIcons } from '@expo/vector-icons'
import { Image, Text, TouchableOpacity, View } from 'react-native'

import { usePickImage } from '../../hooks/usePickImage'

import { styles } from './styles'
export const ImgPicker = () => {
    const { image, pickImage } = usePickImage()
    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={pickImage}>
                <Text>
                    {image ? (
                        <Image source={{ uri: image }} style={styles.image} />
                    ) : (
                        <MaterialIcons
                            name='add-a-photo'
                            style={styles.icon}
                            size={200}
                        />
                    )}
                </Text>
            </TouchableOpacity>
        </View>
    )
}

export default ImgPicker
