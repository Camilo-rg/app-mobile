import { useEffect } from 'react'
import { View } from 'react-native'
import { useDispatch } from 'react-redux'
import { StatusBar } from 'expo-status-bar'
import { useNavigation } from '@react-navigation/native'
import { Image, ImageBackground, Text, TouchableOpacity } from 'react-native'

import StaggerMenu from '../StaggerMenu'

import imgBackground from '../../assets/Actfondos/login1.png'
import { headerShows } from '../../utils/functions/headerShows'

import { styles } from './styles'

export const ImgBackground = ({ children, ...props }) => {
  const dispatch = useDispatch()
  const navigation = useNavigation()
  const { title, avatar } = props
  useEffect(() => {
    headerShows(navigation)
  }, [])

  const handleLogout = () => dispatch(logout())

  return (
    <ImageBackground source={imgBackground} style={styles.container}>
      <StatusBar hidden={true} />
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Image style={styles.avatar} source={avatar} />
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
