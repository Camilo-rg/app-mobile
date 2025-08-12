import { useEffect } from 'react'

import { useOrientation } from '../../hooks/useOrientation'

export const ScreenWrapper = ({ orientation, Component, navigation }) => {
  const { lockVerticalOrientation, lockHorizontalOrientation } = useOrientation()

  console.log('orientation', orientation)
  useEffect(() => {
    const setOrientation = () => {
      if (orientation === 'PORTRAIT') {
        lockVerticalOrientation()
      } else if (orientation === 'LANDSCAPE') {
        lockHorizontalOrientation()
      }
    }

    setOrientation()

    navigation.addListener('focus', setOrientation)
  }, [orientation, lockVerticalOrientation, lockHorizontalOrientation, navigation])

  return <Component orientation={orientation} navigation={navigation} />
}

export default ScreenWrapper
