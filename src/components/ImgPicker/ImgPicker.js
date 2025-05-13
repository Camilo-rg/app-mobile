import { Fragment } from 'react'
import { MaterialIcons } from '@expo/vector-icons'
import { Image, TouchableOpacity, View } from 'react-native'

import { usePickImage } from '../../hooks/usePickImage'

import { styles } from './styles'
import { Card } from 'react-native-elements'

export const ImgPicker = ({ value, handleChange }) => {
    const { pickImage, handleDelImagePick, takePhoto } = usePickImage({
        handleChange,
    })

    const handleImagePick = async () => {
        const selectedImage = await pickImage()
        if (selectedImage) handleChange(selectedImage)
    }

    console.log('ImgPicker value:', value)
    return value ? (
        <Card containerStyle={styles.card}>
            <Image source={{ uri: value }} style={styles.image} />

            <TouchableOpacity
                onPress={handleDelImagePick}
                children={
                    <MaterialIcons name='delete-forever' style={styles.closeIcon} />
                }
            />
        </Card>
    ) : (
        <TouchableOpacity
            onPress={handleImagePick}
            children={
                <MaterialIcons name='add-a-photo' style={styles.icon} size={100} />
            }
        />
    )
}

export default ImgPicker
