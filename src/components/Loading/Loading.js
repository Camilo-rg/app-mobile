import { FAB } from 'react-native-elements'
import styles from './styles'
import { View } from 'react-native-animatable'

export const Loading = ({ loading }) => {
    return (
        <View style={styles.container}>
            <FAB color={styles.fab.color} loading={loading} size='large' />
        </View>
    )
}

export default Loading
