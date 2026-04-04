import { View } from 'react-native-animatable'
import { CheckBox } from 'react-native-elements'

const ChecksValidations = props => {
  const { isChecked, handleOnPress, titleT, titleF } = props

  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      <CheckBox
        title={titleT}
        checked={isChecked === true}
        onPress={() => handleOnPress(true)}
        checkedColor='green'
        checkedIcon='check'
        size={20}
      />
      <CheckBox
        checked={isChecked === false}
        title={titleF}
        onPress={() => handleOnPress(false)}
        checkedColor='red'
        checkedIcon='check'
        size={20}
      />
    </View>
  )
}

export default ChecksValidations
