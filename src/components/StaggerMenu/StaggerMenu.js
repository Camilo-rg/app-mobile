import { useDispatch } from 'react-redux'
import { useNavigation } from '@react-navigation/native'

import useIntl from '../../hooks/useIntl'
import { useVisible } from '../../hooks/useVisible'
import { RP } from '../../utils/constants/routes.constants'

import { styles } from './styles'
import { logout } from '../../services/Auth/auth.slice'
import { SpeedDial } from 'react-native-elements'
import { usePlayers } from '../../hooks/usePlayers'

export const StaggerMenu = () => {
  const { navigate } = useNavigation()
  const { formatMessage } = useIntl()
  const dispatch = useDispatch()
  const { visible, open, close } = useVisible()
  const { activePlayer } = usePlayers()

  return (
    <SpeedDial
      onOpen={open}
      onClose={close}
      isOpen={visible}
      style={styles.container}
      color={styles.SpeedDial.color}
      icon={{ name: 'menu', color: styles.icon.color }}
      openIcon={{ name: 'close', color: styles.icon.color }}
    >
      <SpeedDial.Action
        title={formatMessage({ id: 'text.players' })}
        color={styles.SpeedDial.color}
        onPress={() => {
          navigate(RP.listPlayers)
          close()
        }}
        titleStyle={{
          backgroundColor: styles.icon.color,
          color: styles.txt.color,
          fontWeight: 'bold',
          fontSize: 20,
        }}
        icon={{
          name: 'people',
          color: styles.icon.color,
        }}
      />
      {activePlayer && (
        <SpeedDial.Action
          title={formatMessage({ id: 'title.phases' })}
          color={styles.SpeedDial.color}
          onPress={() => {
            navigate(RP.phases)
            close()
          }}
          titleStyle={{
            backgroundColor: styles.icon.color,
            color: styles.txt.color,
            fontWeight: 'bold',
            fontSize: 20,
          }}
          icon={{
            name: 'home',
            color: styles.icon.color,
          }}
        />
      )}
      <SpeedDial.Action
        title={formatMessage({ id: 'text.logout' })}
        titleStyle={{
          backgroundColor: styles.icon.color,
          color: styles.txt.color,
          fontWeight: 'bold',
          fontSize: 20,
        }}
        color={styles.SpeedDial.color}
        icon={{ name: 'logout', color: styles.icon.color }}
        onPress={() => dispatch(logout())}
      />
    </SpeedDial>
  )
}

export default StaggerMenu
