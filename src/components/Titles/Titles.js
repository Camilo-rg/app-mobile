import { Text, View } from 'react-native'

import { styles } from './Styles'

export const Titles = ({ title, style }) => (
    <View style={{ marginLeft: 40, alignSelf: 'flex-start' }}>
        <Text style={style}>{title}</Text>
    </View>
)

export default Titles
