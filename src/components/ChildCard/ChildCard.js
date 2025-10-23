import { Card } from 'react-native-elements'
import { View, Text, Image, TouchableOpacity } from 'react-native'

import useIntl from '../../hooks/useIntl'

import { styles } from './styles'

const img = require('../../assets/logo-login.png')

export const ChildCard = ({ player, onSelectPlayer }) => {
  const { formatMessage } = useIntl()

  const handleOnSelectPlayer = () => onSelectPlayer(player)

  const renderCard = () => (
    <TouchableOpacity onPress={handleOnSelectPlayer}>
      <Card containerStyle={styles.card} wrapperStyle={styles.wrapper}>
        <Image style={styles.img} source={{ uri: player.avatar ?? img }} />
        <View style={styles.contentText}>
          <Text style={styles.title} numberOfLines={1} ellipsizeMode='clip'>
            {player.name}
          </Text>
          <Text style={styles.gender}>
            {`${formatMessage({ id: 'text.gender' })}: ${player.gender}`}
          </Text>
        </View>
      </Card>
    </TouchableOpacity>
  )

  return renderCard()
}

export default ChildCard
