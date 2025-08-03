import { ScrollView, View } from 'react-native'

import Loading from '../../../components/Loading/Loading'
import { ChildCard } from '../../../components/ChildCard/ChildCard'
import { AddButton } from '../../../components/Button/AddButton/AddButton'
import { ImgBackground } from '../../../components/ImgBackground/ImgBackground'

import { styles } from './styles'
import useIntl from '../../../hooks/useIntl'
import { usePlayers } from '../../../hooks/usePlayers'
import { RP } from '../../../utils/constants/routes.constants'

export const ListPlayers = () => {
  const { formatMessage } = useIntl()

  const { players, loading, dispatch } = usePlayers()
  //comentario para carlos o camilo con ese dispatch y haciendo uso de una actions
  //ubicada en context/actions hay una accion que se llama setActivePlayer
  // le deben pasar la accion y el valor
  //ejemplo
  // dispatch({ type: playerAction.SET_ACTIVE_PLAYER, payload:  jugador })
  // eso lo ejecutan en el onClick
  //ajustar la tarjeta para pasarle un evento onClick y al darle click ahi ejecutar ese dispatch
  if (!players) return null

  const renderList = () => (
    <ImgBackground title={formatMessage({ id: 'text.players' })}>
      <View style={styles.container}>
        <AddButton buttonName='add' route={RP.signUpPlayer} />
        {loading ? (
          <Loading loading={loading} />
        ) : (
          <ScrollView style={styles.list}>
            {players?.map(item => (
              <ChildCard key={item._id} {...item} />
            ))}
          </ScrollView>
        )}
      </View>
    </ImgBackground>
  )

  return renderList()
}
