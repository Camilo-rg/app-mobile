import { useDispatch } from 'react-redux'
import { useNavigation } from '@react-navigation/native'
import { View, TouchableOpacity, Text } from 'react-native'
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons'

import useIntl from '../../hooks/useIntl'
import { useVisible } from '../../hooks/useVisible'
import { RP } from '../../utils/constants/routes.constants'
import { styles } from './styles'
import { logout } from '../../services/Auth/auth.slice'
import { usePlayers } from '../../hooks/usePlayers'

export const StaggerMenu = () => {
  const { navigate } = useNavigation()
  const { formatMessage } = useIntl()
  const dispatch = useDispatch()
  const { visible, open, close } = useVisible()
  const { activePlayer } = usePlayers()

  const toggle = () => (visible ? close() : open())

  return (
    <View style={styles.container}>
      {visible && (
        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => {
              navigate(RP.listPlayers)
              close()
            }}
          >
            <Text style={styles.actionTittle}>
              {formatMessage({ id: 'text.players' })}
            </Text>
            <View style={styles.actionIconCircle}>
              <MaterialDesignIcons
                name='account-multiple'
                size={24}
                color={styles.icon.color}
              />
            </View>
          </TouchableOpacity>

          {activePlayer && (
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => {
                navigate(RP.phases)
                close()
              }}
            >
              <Text style={styles.actionTittle}>
                {formatMessage({ id: 'title.phases' })}
              </Text>
              <View style={styles.actionIconCircle}>
                <MaterialDesignIcons
                  name='home'
                  size={24}
                  color={styles.icon.color}
                />
              </View>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => dispatch(logout())}
          >
            <Text style={styles.actionTittle}>
              {formatMessage({ id: 'text.logout' })}
            </Text>
            <View style={styles.actionIconCircle}>
              <MaterialDesignIcons
                name='logout'
                size={24}
                color={styles.icon.color}
              />
            </View>
          </TouchableOpacity>
        </View>
      )}

      {/* Botón principal */}
      <TouchableOpacity style={styles.mainButton} onPress={toggle}>
        <MaterialDesignIcons
          name={visible ? 'close' : 'menu'}
          size={28}
          color={styles.icon.color}
        />
      </TouchableOpacity>
    </View>
  )
}

export default StaggerMenu
