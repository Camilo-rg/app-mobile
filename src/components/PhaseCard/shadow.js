import { Shadow } from 'react-native-shadow-2'

export const ShadowWrapper = ({ children }) => {
  return (
    <Shadow
      distance={-2}
      startColor='rgba(0,66,66, 0.5)'
      endColor='rgba(0,66,66, 0.2)'
      offset={[8, 10]}
      radius={30}
    >
      {children}
    </Shadow>
  )
}
