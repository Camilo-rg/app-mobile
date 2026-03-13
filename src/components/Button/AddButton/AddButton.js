import { TouchableOpacity } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { styles } from './styles'
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons'

export const AddButton = ({ route }) => {
  const { navigate } = useNavigation()
  const handleOnPress = () => navigate(route)

  return (
    <TouchableOpacity style={styles.button} onPress={handleOnPress}>
      <MaterialDesignIcons
        size={70}
        name='plus'
        style={styles.icon}
        color={styles.icon.color}
      />
    </TouchableOpacity>
  )
}

export default AddButton
