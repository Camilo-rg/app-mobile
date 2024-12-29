import { useState } from 'react'
import * as ImagePicker from 'expo-image-picker'

export const usePickImage = () => {
    const [image, setImage] = useState(null)

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        })

        if (!result.canceled) {
            const selectedImageUri = result.assets[0].uri
            setImage(selectedImageUri)
            return selectedImageUri // Devuelve el URI de la imagen seleccionada
        }
        return null // Si se cancela, devuelve null
    }

    return { image, pickImage }
}
