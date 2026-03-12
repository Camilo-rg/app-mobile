import { ScrollView, Text, View } from 'react-native'

import Loading from '../../../components/Loading/Loading'
import { ChildCard } from '../../../components/ChildCard/ChildCard'
import { AddButton } from '../../../components/Button/AddButton/AddButton'
import { ImgBackground } from '../../../components/ImgBackground/ImgBackground'

import useIntl from '../../../hooks/useIntl'
import { usePlayers } from '../../../hooks/usePlayers'
import { RP } from '../../../utils/constants/routes.constants'

import { styles } from './styles'

export const ListPlayers = ({ navigation }) => {
  const { formatMessage } = useIntl()
  const { players, loading, dispatch } = usePlayers()

  if (loading) return null

  const handleSelectPlayer = player => {
    dispatch({ type: 'SET_ACTIVE_PLAYER', payload: player })
    navigation.navigate(RP.phases)
  }

  const mapPlayers = players
    ?.sort((a, b) => a.name.localeCompare(b.name))
    .map(item => (
      <ChildCard key={item._id} player={item} onSelectPlayer={handleSelectPlayer} />
    ))

  return (
    <ImgBackground title={formatMessage({ id: 'text.players' })}>
      <View style={styles.container}>
        <AddButton buttonName='add' route={RP.signUpPlayer} />
        {loading ? (
          <Loading loading={loading} />
        ) : (
          <ScrollView style={styles.list}>
            <>{mapPlayers}</>
          </ScrollView>
        )}
      </View>
    </ImgBackground>
  )
}
