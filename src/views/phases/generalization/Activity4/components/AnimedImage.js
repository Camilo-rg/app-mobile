import React, { useEffect, useState, useRef } from 'react'
import { Image, StyleSheet } from 'react-native'

const AnimedImage = React.memo(props => {
  const {
    initialImage,
    animationFrames,
    style,
    frameDuration = 200,
    loop = 3,
    trigger,
    onFinish = () => {},
  } = props

  const [currentImage, setCurrentImage] = useState(initialImage)
  const [nextImage, setNextImage] = useState(null)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (trigger) {
      startAnimation()
    }
    return () => clearInterval(intervalRef.current)
  }, [trigger])

  const startAnimation = () => {
    if (!animationFrames || animationFrames.length === 0) return
    let frameIndex = 0
    let loopCount = 0

    intervalRef.current = setInterval(() => {
      if (loopCount >= loop) {
        clearInterval(intervalRef.current)
        setCurrentImage(initialImage)
        onFinish()
      } else {
        setNextImage(animationFrames[frameIndex])
      }
      if (frameIndex < animationFrames.length - 1) {
        frameIndex++
      } else {
        loopCount++
        frameIndex = 0
      }
    }, frameDuration)
  }

  const handleLoad = () => {
    if (nextImage) {
      setCurrentImage(nextImage)
      setNextImage(null)
    }
  }

  return (
    <>
      <Image source={currentImage} style={style} />
      {nextImage && (
        <Image source={nextImage} style={styles.hidden} onLoad={handleLoad} />
      )}
    </>
  )
})

AnimedImage.displayName = 'AnimedImage'

const styles = StyleSheet.create({
  hidden: {
    width: 0,
    height: 0,
    position: 'absolute',
    opacity: 0,
  },
})

export default AnimedImage
