import { useEffect } from 'react'
import { View } from 'react-native'
import { useDispatch } from 'react-redux'
import { StatusBar } from 'expo-status-bar'
import { useNavigation } from '@react-navigation/native'
import { Image, ImageBackground, Text, TouchableOpacity } from 'react-native'

import StaggerMenu from '../StaggerMenu'

import imgAvatar from '../../assets/ActImg/cocodrilo.png'
import imgBackground from '../../assets/Actfondos/fases2.png'
import { headerShows } from '../../utils/functions/headerShows'

import { styles } from './styles'

export const ImgBackground = ({ children, ...props }) => {
    const dispatch = useDispatch()
    const navigation = useNavigation()
    const { title } = props
    useEffect(() => {
        headerShows(navigation)
    }, [])

    const handleLogout = () => dispatch(logout())

    return (
        <ImageBackground source={imgBackground} style={styles.container}>
            <StatusBar hidden={true} />
            <View style={styles.header}>
                <View style={styles.headerContent}>
                    <Image style={styles.avatar} source={imgAvatar} />
                    <TouchableOpacity onPress={handleLogout}>
                        <Text style={styles.name}>{title}</Text>
                    </TouchableOpacity>
                </View>
            </View>
            {children}
            <StaggerMenu />
        </ImageBackground>
    )
}
