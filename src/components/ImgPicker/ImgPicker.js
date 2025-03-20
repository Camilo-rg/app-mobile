import { Fragment } from 'react'
import { MaterialIcons } from '@expo/vector-icons'
import { Image, Text, TouchableOpacity, View } from 'react-native'

import { usePickImage } from '../../hooks/usePickImage'

import { styles } from './styles'

export const ImgPicker = ({ value, handleChange }) => {
    const { pickImage, handleDelImagePick } = usePickImage({ handleChange })

    const handleImagePick = async () => {
        const selectedImage = await pickImage()
        if (selectedImage) handleChange(selectedImage)
    }

    return (
        <View style={styles.container}>
            <Text>
                {value ? (
                    <Fragment>
                        <Image source={{ uri: value }} style={styles.image} />
                        <TouchableOpacity
                            onPress={handleDelImagePick}
                            children={
                                <MaterialIcons
                                    name='close'
                                    style={styles.closeIcon}
                                />
                            }
                        />
                    </Fragment>
                ) : (
                    <TouchableOpacity
                        onPress={handleImagePick}
                        children={
                            <MaterialIcons
                                name='add-a-photo'
                                style={styles.icon}
                                size={100}
                            />
                        }
                    />
                )}
            </Text>
        </View>
    )
}

export default ImgPicker
