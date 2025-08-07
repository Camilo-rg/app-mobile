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
  if (!players) return null

  const handleChangePlayer = player =>
    dispatch({ type: 'SET_ACTIVE_PLAYER', payload: player })

  const renderList = () => (
    <ImgBackground title={formatMessage({ id: 'text.players' })}>
      <View style={styles.container}>
        <AddButton buttonName='add' route={RP.signUpPlayer} />
        {loading ? (
          <Loading loading={loading} />
        ) : (
          <ScrollView style={styles.list}>
            {players?.map(item => (
              <ChildCard
                key={item._id}
                {...item}
                handleChangePlayer={handleChangePlayer}
              />
            ))}
          </ScrollView>
        )}
      </View>
    </ImgBackground>
  )

  return renderList()
}
