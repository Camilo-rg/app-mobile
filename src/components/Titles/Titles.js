import { Text, View } from 'react-native'

import { styles } from './Styles'

export const Titles = ({ title }) => (
    <View style={{ marginLeft: 40, alignSelf: 'flex-start' }}>
        <Text style={styles.instructions1}>{title}</Text>
    </View>
)

export default Titles
