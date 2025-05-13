import { useState } from 'react'
import * as ImagePicker from 'expo-image-picker'
import { successMessage } from '../utils/notifications/message.actions'

export const usePickImage = ({ handleChange }) => {
    const [image, setImage] = useState(null)

    const pickImage = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync()

        if (status !== 'granted') {
            alert('Permission to access media library is required!')
            return
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: 'images',
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        })

        if (!result.canceled) {
            console.log('result:', result)
            const selectedImageUri = result.assets[0].uri
            const selectFile = result.assets
            setImage(selectedImageUri)

            return { uri: selectedImageUri, asset: selectFile }
        }
        return null
    }
    const handleDelImagePick = () => {
        setImage(null)
        handleChange('')
        successMessage('Deleted Image')
    }

    return { image, setImage, pickImage, handleDelImagePick }
}
