import { Image } from 'react-native'
import coco from '../../assets/ActImg/cocodrilo.png'

export const HeaderAvatar = ({ avatar = coco, style }) => (
  <Image
    style={style}
    source={typeof avatar === 'string' ? { uri: avatar } : avatar}
  />
)
