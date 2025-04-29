import React from 'react'
import { SpeedDial } from '@rneui/themed'
import { useVisible } from '../../hooks/useVisible'
import { styles } from './styles'
import { useNavigation } from '@react-navigation/native'
import { RP } from '../../utils/constants/routes.constants'

export default route => {
    const { navigate } = useNavigation()

    const { visible, open, close } = useVisible()

    return (
        <SpeedDial
            onOpen={open}
            onClose={close}
            isOpen={visible}
            style={styles.container}
            color={styles.SpeedDial.color}
            icon={{ name: 'menu', color: styles.icon.color }}
            openIcon={{ name: 'close', color: { color: styles.icon.color } }}
        >
            <SpeedDial.Action
                title='Jugadores'
                color={styles.SpeedDial.color}
                onPress={() => {
                    navigate(RP.listPlayers)
                    close()
                }}
                icon={{
                    name: 'people',
                    color: styles.icon.color,
                }}
            />
            <SpeedDial.Action
                title='cerrar sesión'
                titleStyle={{ backgroundColor: 'red', color: styles.icon.color }}
                color='red'
                icon={{ name: 'logout', color: styles.icon.color }}
                onPress={() => console.log('Delete Something')}
            />
        </SpeedDial>
    )
}
