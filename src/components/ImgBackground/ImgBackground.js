import { useEffect } from 'react'
import { View } from 'react-native'
import { useDispatch } from 'react-redux'
import { StatusBar } from 'expo-status-bar'
import { useNavigation } from '@react-navigation/native'
import { Image, ImageBackground, Text, TouchableOpacity } from 'react-native'
import coco from '../../assets/ActImg/cocodrilo.png'

import StaggerMenu from '../StaggerMenu'

import { logout } from '../../services/Auth/auth.slice'
import imgBackground from '../../assets/Actfondos/login4.png'
import { headerShows } from '../../utils/functions/headerShows'

import { styles } from './styles'
import useAuth from '../../hooks/useAuth'
import { AUTH } from '../../utils/constants/redux.constants'
import { HeaderAvatar } from '../Avatars/HeaderAvatar'

export const ImgBackground = ({ children, avatar, title }) => {
  const dispatch = useDispatch()
  const navigation = useNavigation()
  //const { title, avatar } = props
  /* const validateAvatar =
    avatar && typeof avatar === 'string'
      ? { uri: avatar }
      : require('../../assets/ActImg/cocodrilo.png') */
  const { authentication } = useAuth({ reducer: AUTH })

  console.log('AVATAR CARGADO: ', avatar)
  useEffect(() => {
    headerShows(navigation)
  }, [])

  const handleLogout = () => dispatch(logout())
  const renderImgBackground = () => (
    <ImageBackground
      source={imgBackground}
      style={styles.container}
      resizeMode='stretch'
    >
      <StatusBar hidden={true} />
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <HeaderAvatar style={styles.avatar} />
          <TouchableOpacity onPress={handleLogout}>
            <Text style={styles.name}>{title}</Text>
          </TouchableOpacity>
        </View>
      </View>
      {children}
      {authentication && <StaggerMenu />}
    </ImageBackground>
  )

  return renderImgBackground()
}
