import { Text, TouchableOpacity } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { RP } from '../../../utils/constants/routes.constants'

import { styles } from './styles'
import { Icon } from 'react-native-elements'

export const AddButton = ({ buttonName }) => {
    const { navigate } = useNavigation()
    const handleOnPress = () => navigate(RP.signUpPlayer)

    return (
        <TouchableOpacity style={styles.button} onPress={handleOnPress}>
            <Icon
                name='add'
                size={100}
                style={styles.icon}
                color={styles.icon.color}
            />
        </TouchableOpacity>
    )
}

export default AddButton
