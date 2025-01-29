import { MaterialIcons } from '@expo/vector-icons'
import { Image, Text, TouchableOpacity, View } from 'react-native'

import { usePickImage } from '../../hooks/usePickImage'

import { styles } from './styles'
import { Fragment } from 'react'

import { successMessage } from '../../utils/notifications/message.actions'

export const ImgPicker = ({ value, handleChange }) => {
    const { pickImage, setImage, image } = usePickImage()

    const handleImagePick = async () => {
        const selectedImage = await pickImage()
        if (selectedImage) handleChange(selectedImage)
        successMessage('Picked Image ')
    }

    const handleDelImagePick = () => {
        setImage(null)
        handleChange('')
        successMessage('Deleted Image')
    }

    return (
        <View style={styles.container}>
            <Text>
                {image ? (
                    <Fragment>
                        <Image source={{ uri: value }} style={styles.image} />
                        <TouchableOpacity onPress={handleDelImagePick}>
                            <MaterialIcons name='close' style={styles.closeIcon} />
                        </TouchableOpacity>
                    </Fragment>
                ) : (
                    <TouchableOpacity onPress={handleImagePick}>
                        <MaterialIcons
                            name='add-a-photo'
                            style={styles.icon}
                            size={100}
                        />
                    </TouchableOpacity>
                )}
            </Text>
        </View>
    )
}

export default ImgPicker
