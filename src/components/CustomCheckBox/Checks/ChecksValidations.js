import { View } from 'react-native-animatable'
import { CheckBox } from 'react-native-elements'

const ChecksValidations = ({ ...props }) => {
    const { isChecked, handleOnPress, titleT, titleF } = props

    return (
        <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
            <CheckBox
                title={titleT}
                checked={isChecked}
                onPress={handleOnPress}
                checkedColor='green'
                checkedIcon='check'
            />
            <CheckBox
                checked={!isChecked}
                title={titleF}
                onPress={handleOnPress}
                checkedColor='red'
                checkedIcon={'close'}
            />
        </View>
    )
}

export default ChecksValidations
