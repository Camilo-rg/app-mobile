import { Image } from 'react-native'
import coco from '../../assets/ActImg/cocodrilo.png'

export const HeaderAvatar = ({ avatar, style }) => {
  return <Image style={style} source={{ uri: avatar || coco }} />
}
