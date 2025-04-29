import { StatusBar } from 'expo-status-bar'
import { View } from 'react-native'
import {
    Image,
    ImageBackground,
    StyleSheet,
    Text,
    TouchableOpacity,
} from 'react-native'
import { useDispatch } from 'react-redux'
import { headerShows } from '../../utils/functions/headerShows'
import { useEffect } from 'react'
import { useNavigation } from '@react-navigation/native'
import StaggerMenu from '../StaggerMenu'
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
        <ImageBackground
            source={require('../../assets/Actfondos/fases2.png')}
            style={styles.container}
        >
            <StatusBar hidden={true} />
            <View style={styles.header}>
                <View style={styles.headerContent}>
                    <Image
                        style={styles.avatar}
                        source={require('../../assets/ActImg/cocodrilo.png')}
                    />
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
