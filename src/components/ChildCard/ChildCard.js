import { Card } from 'react-native-elements'
import { View, Text, Image, TouchableOpacity } from 'react-native'

import { styles } from './styles'
import useIntl from '../../hooks/useIntl'

const img = require('../../assets/logo-login.png')

export const ChildCard = props => {
  const { name, gender, avatar, handleChangePlayer, _id } = props

  const { formatMessage } = useIntl()

  const renderCard = () => (
    <TouchableOpacity onPress={() => handleChangePlayer(_id)}>
      <Card containerStyle={styles.card} wrapperStyle={styles.wrapper}>
        <Image style={styles.img} source={{ uri: avatar ?? img }} />
        <View style={styles.contentText}>
          <Text style={styles.title}>{name}</Text>
          <Text style={styles.gender}>
            {`${formatMessage({ id: 'text.gender' })}: ${gender}`}
          </Text>
        </View>
      </Card>
    </TouchableOpacity>
  )

  return renderCard()
}

export default ChildCard
