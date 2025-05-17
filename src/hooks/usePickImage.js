import { useState } from 'react'
import * as ImagePicker from 'expo-image-picker'
import { successMessage } from '../utils/notifications/message.actions'
import { Alert } from 'react-native'

export const usePickImage = ({ handleChange }) => {
    const [image, setImage] = useState(null)

    const pickImage = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync()

        if (status !== 'granted') {
            Alert('Permission to access media library is required!')
            return
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: 'images',
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        })

        if (!result.canceled) {
            const selectedAsset = result.assets[0]
            setImage(selectedAsset.uri)

            // Devolvemos el asset completo
            return selectedAsset
        }
        return null
    }

    const handleDelImagePick = () => {
        setImage(null)
        handleChange(null)
        successMessage('Deleted Image')
    }

    return { image, setImage, pickImage, handleDelImagePick }
}
