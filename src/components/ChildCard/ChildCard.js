import { View, Text } from 'react-native'
import { Card } from 'react-native-elements'

import { styles } from './styles'

const img = require('../../assets/logo-login.png')

const { Image } = Card

export const ChildCard = ({ name, gender }) => {
    return (
        <Card containerStyle={styles.card} wrapperStyle={styles.wrapper}>
            <Image style={styles.img} source={img} />
            <View style={styles.contentText}>
                <Text style={styles.title}>{name} </Text>
                <Text style={styles.gender}>{gender}</Text>
            </View>
        </Card>
    )
}

export default ChildCard
