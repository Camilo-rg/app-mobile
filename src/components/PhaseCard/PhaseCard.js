import { View } from 'react-native-animatable'
import { ShadowWrapper } from './shadow'
import { styles } from './style'
import { Image, Text, TouchableOpacity } from 'react-native'
import { RP } from '../../utils/constants/routes.constants'
import useIntl from '../../hooks/useIntl'

export const PhaseCard = ({ data, navigation, bgColor }) => {
  const { formatMessage } = useIntl()

  return (
    <View style={styles.bodyContainer} key={data?._id}>
      <TouchableOpacity
        onPress={() => navigation.navigate(RP[data?.namePhase].five)}
      >
        <ShadowWrapper>
          <View style={[styles.menuBox, { backgroundColor: bgColor }]}>
            <Image style={styles.icon} source={{ uri: data?.icon }} />
            <Text style={styles.info}>
              {formatMessage({
                id: `text.${data?.namePhase}`,
              })}
            </Text>
          </View>
        </ShadowWrapper>
      </TouchableOpacity>
    </View>
  )
}
