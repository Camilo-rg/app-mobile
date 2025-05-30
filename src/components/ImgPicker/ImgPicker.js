import { MaterialIcons } from '@expo/vector-icons'
import { Image, TouchableOpacity } from 'react-native'

import { usePickImage } from '../../hooks/usePickImage'

import { styles } from './styles'
import { Card } from 'react-native-elements'
import { useEffect } from 'react'

export const ImgPicker = ({ value, handleChange }) => {
    const { pickImage, handleDelImagePick, image } = usePickImage({
        handleChange,
    })

    const handleImagePick = async () => {
        const selectedImage = await pickImage()
        if (selectedImage) {
            // Guardamos el objeto completo que incluye uri y asset
            handleChange(selectedImage)
        }
    }

    // Extraemos la URI del valor para mostrar la imagen
    const imageUri = value?.uri || value || image

    useEffect(() => {}, [image])

    return imageUri ? (
        <Card containerStyle={styles.card}>
            <Image source={{ uri: imageUri }} style={styles.image} />
            <TouchableOpacity onPress={handleDelImagePick}>
                <MaterialIcons name='delete-forever' style={styles.closeIcon} />
            </TouchableOpacity>
        </Card>
    ) : (
        <TouchableOpacity onPress={handleImagePick}>
            <MaterialIcons name='add-a-photo' style={styles.icon} size={100} />
        </TouchableOpacity>
    )
}

export default ImgPicker
