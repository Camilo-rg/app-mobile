import { Image, View, Text } from 'react-native'
import errorIcon from '../../assets/ActImg/error-icon.png'

export const ErrorIcon = ({
  style,
  textStyle,
  errorText = '0/10',
  containerStyle,
}) => (
  <View
    style={[
      { flexDirection: 'row', alignItems: 'center', marginTop: 40 },
      containerStyle,
    ]}
  >
    <Image style={style} source={errorIcon} />
    <Text style={textStyle}>{errorText}</Text>
  </View>
)
