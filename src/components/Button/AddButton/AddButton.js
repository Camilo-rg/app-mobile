import { TouchableOpacity } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { styles } from './styles'
import { Icon } from 'react-native-elements'

export const AddButton = ({ ...props }) => {
    const { buttonName, route } = props
    const { navigate } = useNavigation()
    const handleOnPress = () => navigate(route)

    return (
        <TouchableOpacity style={styles.button} onPress={handleOnPress}>
            <Icon
                size={100}
                name={buttonName}
                style={styles.icon}
                color={styles.icon.color}
            />
        </TouchableOpacity>
    )
}

export default AddButton
