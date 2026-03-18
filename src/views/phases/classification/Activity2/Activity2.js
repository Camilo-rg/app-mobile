import { useRef, useState, useEffect } from 'react'
import {
  View,
  StyleSheet,
  PanResponder,
  Animated,
  Image,
  Text,
  ImageBackground,
  TouchableOpacity,
} from 'react-native'
import { BlurView } from 'expo-blur'
import * as Animatable from 'react-native-animatable'
import * as Speech from 'expo-speech'
import LottieView from 'lottie-react-native'
import { RP } from '../../../../utils/constants/routes.constants'
import styles from './components/styles'
import { ErrorIcon } from '../../../../components/ErrorIcon/ErrorIcon'
import { useActivity } from '../../../../hooks/useActivity'
import { useProgress } from '../../../../hooks/useProgress'
import { PHASES } from '../../../../utils/constants/phases.constants'
import { useSpeech } from '../../../../hooks/useSpeech'

const getRandom = range => {
  return Math.floor(Math.random() * range)
}

//region Circularlayout
const CircularLayout = ({ children }) => {
  const radius = 85
  const center = { x: radius, y: radius }
  const totalItems = Math.min(children.length, 10)

  const [positions, setPositions] = useState([])

  useEffect(() => {
    if (positions.length === 0) {
      const newPositions = children.map((_, index) => {
        const angle = (2 * Math.PI * index) / totalItems - Math.PI / 2
        return {
          left: center.x + radius * Math.cos(angle) - 25,
          top: center.y + radius * Math.sin(angle) - 25,
        }
      })
      setPositions(newPositions)
    }
  }, [children.length])

  return (
    <View
      style={[
        styles.container,
        { position: 'relative', width: 3 * radius, height: 2.6 * radius },
      ]}
    >
      {children.map((child, index) => {
        const position = positions[index] || {}
        return (
          <Animated.View
            key={index}
            style={[
              styles.item,
              {
                position: 'absolute',
                left: position.left || 0,
                top: position.top || 0,
              },
            ]}
          >
            {child}
          </Animated.View>
        )
      })}
    </View>
  )
}

const Blender = ({ source, images, style, onLayout }) => {
  return (
    <View>
      <Image source={source} style={style} onLayout={onLayout} />

      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        {images.map((current, index) => (
          <Image key={index} source={current.image} style={styles.fruitOnBlender} />
        ))}
      </View>
    </View>
  )
}
//region BuildGame
const BuildClasificationGame = ({ config, correctColorProp, onSelect, Max }) => {
  const [optionImages, setOptionImages] = useState([])
  const [correctColor, setCorrectColor] = useState('')
  const [correctColorCantity, setCorrectColorCantity] = useState(0)
  const [imageLayout, setImageLayout] = useState(null)
  const [referenceLayout, setReferenceLayout] = useState({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  })
  const [animatedValues, setAnimatedValues] = useState({})
  const dragOffset = useRef({ x: 0, y: 0 })
  const [isLoaded, setIsLoaded] = useState(false)
  const [shakeKey, setShakeKey] = useState(0)
  const [correctAnswers, setCorrectAnswers] = useState([])
  const [imagesOnBlender, setImagesOnBlender] = useState([])

  useEffect(() => {
    if (optionImages.length > 0) {
      const initialPositions = optionImages.reduce((acc, image, index) => {
        if (!animatedValues[image.id]) {
          acc[image.id] = {
            animatedValue: new Animated.ValueXY({
              x: calculateInitialPosition(index).left,
              y: calculateInitialPosition(index).top,
            }),
            initialPosition: {
              x: calculateInitialPosition(index).left,
              y: calculateInitialPosition(index).top,
            },
          }
        } else {
          acc[image.id] = animatedValues[image.id]
        }
        return acc
      }, {})
      setAnimatedValues(initialPositions)
    }
  }, [optionImages])
  const handleShakeKey = () => {
    setShakeKey(shakeKey + 1)
  }

  const chooseParts = (images, colorPriority) => {
    if (!images || images.length === 0) {
      console.warn('No hay imágenes disponibles para seleccionar.')
      return []
    }

    const choosedImages = []
    const maxImages = Math.min(Max, images.length)

    if (colorPriority) {
      const prioritizedImages = images.filter(image => image.color === colorPriority)

      const numToAdd = Math.min(1, prioritizedImages.length)
      for (let i = 0; i < numToAdd; i++) {
        choosedImages.push(prioritizedImages[i])
        const indexToRemove = images.indexOf(prioritizedImages[i])
        if (indexToRemove > -1) {
          images.splice(indexToRemove, 1)
        }
      }
    }

    while (choosedImages.length < maxImages) {
      const randomIndex = getRandom(images.length)
      choosedImages.push(images[randomIndex])
      images.splice(randomIndex, 1)
    }

    return choosedImages
  }

  const chooseCorrectColor = () => {
    if (!optionImages || optionImages.length === 0) {
      setCorrectColor('black')
      setCorrectColorCantity(0)
      return
    }

    const randomIndex = getRandom(optionImages.length)
    const choosedColor = optionImages[randomIndex].color || 'black'
    setCorrectColor(choosedColor)
  }

  const checkCorrectColorCantity = images => {
    const cantity = images.filter(i => i.color === correctColor).length
    setCorrectColorCantity(cantity)
  }

  const getOptionsImagesAndChoose = () => {
    const imageRecollection = config.options
      .map(option => ({
        image: option.image,
        color: option.color,
        id: option.id,
      }))
      .sort(() => Math.random() - 0.5)
    const choosed = chooseParts(imageRecollection, correctColorProp)
    setOptionImages(choosed)
  }

  const asignColor = async () => {
    setCorrectColor(correctColorProp || 'black')
    checkCorrectColorCantity(optionImages)
  }

  useEffect(() => {
    if (correctColorProp) {
      asignColor()
    } else {
      chooseCorrectColor()
    }
  }, [isLoaded])

  const build = async () => {
    getOptionsImagesAndChoose()
    setIsLoaded(true)
  }

  useEffect(() => {
    const buildGame = async () => {
      await build()
      setIsLoaded(true)
    }
    buildGame()

    return () => {
      // Limpieza al desmontar
      setOptionImages([])
      setCorrectAnswers([])
    }
  }, [])

  useEffect(() => {
    checkCorrectColorCantity(optionImages)
  }, [correctColor])

  //region CalculateInitialPosition
  const calculateInitialPosition = index => {
    const radius = 60
    const center = { x: radius, y: radius }
    const itemWidth = 50
    const itemHeight = 50
    const totalItems = Math.min(optionImages.length, 10)
    const angle = (2 * Math.PI * index) / totalItems - Math.PI / 2

    const left = center.x + radius * Math.cos(angle) - itemWidth / 2 - 40
    const top = center.y + radius * Math.sin(angle) - itemHeight / 2 - 90

    return {
      left,
      top: Math.max(top, 0),
    }
  }
  //region Evaluation
  const handleEvaluation = (x, y, object) => {
    Speech.stop()
    let isCorrect
    if (isHoveringReference(x, y)) {
      isCorrect = onHover(object)
    }
    const { animatedValue, initialPosition } = animatedValues[object.id]
    Animated.timing(animatedValue, {
      toValue: { x: initialPosition.x, y: initialPosition.y },
      duration: 500,
      useNativeDriver: false,
    }).start()
  }

  const onHover = object => {
    if (object.color !== correctColor) {
      onSelect(false, object.id, false)
      return false
    }

    const updatedAnswers = [...correctAnswers, object.id]
    setCorrectAnswers(updatedAnswers)

    const isComplete = updatedAnswers.length === correctColorCantity

    onSelect(true, object.id, isComplete)
    setImagesOnBlender([...imagesOnBlender, object])
    handleShakeKey()

    if (!isComplete) {
      setOptionImages(optionImages.filter(img => img.id !== object.id))
    }
    return true
  }

  const isHoveringReference = (imageX, imageY) => {
    if (!imageLayout) return false

    const { x, y, width, height } = imageLayout

    return imageX >= x && imageX <= x + width && imageY >= y && imageY <= y + height
  }

  const handlePanResponderMove = (index, gestureState) => {
    const { animatedValue } = animatedValues[index]
    let imageX = gestureState.moveX - referenceLayout.x - dragOffset.current.x
    let imageY = gestureState.moveY - referenceLayout.y - dragOffset.current.y
    animatedValue.setValue({ x: imageX, y: imageY })
  }

  const onReferenceLayout = event => {
    const { x, y, width, height } = event.nativeEvent.layout
    setReferenceLayout({ x, y, width, height })
  }

  const onImageLayout = event => {
    const { x, y, width, height } = event.nativeEvent.layout
    setImageLayout({ x, y, width, height })
  }

  const colors = {
    green: 'verde',
    yellow: 'amarillo',
    red: 'rojo',
    purple: 'morado',
    blue: 'azul',
    orange: 'naranja',
  }

  return (
    <View
      onLayout={onReferenceLayout}
      style={[styles.gameContainer, { position: 'relative' }]}
    >
      <Text style={{ fontFamily: 'ocean', margin: 0, left: '10%', fontSize: 16 }}>
        Lleva hacia la licuadora todas las frutas de color:{'  '}
        <Text
          style={{
            color: correctColor || 'black',
            textShadowColor: 'black',
            textShadowOffset: { width: -1, height: 1 },
            textShadowRadius: 1,
          }}
        >
          {colors[correctColor] || 'color no definido'}
        </Text>
      </Text>
      <View style={{ flexDirection: 'row', gap: 80, marginTop: 40 }}>
        <Blender
          source={config.reference}
          style={{ width: 200, height: 200 }}
          onLayout={onImageLayout}
          images={imagesOnBlender}
          key={shakeKey}
        />
        <CircularLayout>
          {optionImages.map(current => {
            const panResponder = PanResponder.create({
              onStartShouldSetPanResponder: () => true,
              onPanResponderGrant: (evt, gestureState) => {
                dragOffset.current = {
                  x:
                    gestureState.x0 -
                    animatedValues[current.id].animatedValue.x._value,
                  y:
                    gestureState.y0 -
                    animatedValues[current.id].animatedValue.y._value,
                }
              },
              onPanResponderMove: (evt, gestureState) => {
                handlePanResponderMove(current.id, gestureState)
              },
              onPanResponderRelease: (evt, gestureState) => {
                const { moveX, moveY, dx, dy } = gestureState
                const { animatedValue, initialPosition } = animatedValues[current.id]
                //nueva estructura
                if (Math.abs(dx) > 10 || Math.abs(dy) > 10) {
                  handleEvaluation(moveX, moveY, current)
                } else {
                  const { animatedValue, initialPosition } =
                    animatedValues[current.id]
                  Animated.timing(animatedValue, {
                    toValue: {
                      x: initialPosition.x,
                      y: initialPosition.y,
                    },
                    duration: 300,
                    useNativeDriver: false,
                  }).start()
                }
              },
            })

            return (
              <Animated.View
                key={current.id}
                style={[
                  {
                    position: 'absolute',
                    width: 80,
                    height: 80,
                    transform: [
                      {
                        translateX:
                          animatedValues[current.id]?.animatedValue?.x || 0,
                      },
                      {
                        translateY:
                          animatedValues[current.id]?.animatedValue?.y || 0,
                      },
                    ],
                  },
                ]}
                {...panResponder.panHandlers}
              >
                <Image
                  source={current.image}
                  style={{ width: 70, height: 70, resizeMode: 'contain' }}
                />
              </Animated.View>
            )
          })}
        </CircularLayout>
      </View>
    </View>
  )
}

const CelebrationPage = ({ navigation }) => {
  return (
    <TouchableOpacity
      style={StyleSheet.absoluteFill}
      onPress={() => navigation.navigate(RP.classification.three)}
    >
      <View style={styles.celebrationContainer}>
        <LottieView
          source={require('../../../../components/Celebration.json')}
          autoPlay
          loop
          style={styles.celebrationAnimation}
        />

        <Text style={styles.congratsText}>¡Felicidades!</Text>
        <Text style={styles.subText}>¡Lo lograste!</Text>
      </View>
    </TouchableOpacity>
  )
}

const animaciones = {
  rotar: {
    animation: 'rotate',
    duration: 3000,
    easing: 'linear',
    iterationCount: 'infinite',
  },
  bocina: {
    animation: 'tada',
    duration: 1500,
    easing: 'ease-in-out',
    iterationCount: 'infinite',
  },
}
//region ACT2
const Act2C = ({ navigation }) => {
  const [index, setIndex] = useState(0)
  const [shakeKey, setShakeKey] = useState(0)
  const handleShakeRef = useRef(null)
  const [insigniesScore, setInsigniesScore] = useState([0, 0, 0])
  const [corrects, setCorrects] = useState(0)
  const [incorrects, setIncorrects] = useState(0)
  const [errorCount, setErrorCount] = useState(0)
  const [totalError, setTotalErrors] = useState(0)
  const [startedAt, setStartedAt] = useState(new Date().toISOString())
  const { getActivity } = useActivity()
  const {
    title,
    description: rawDescription,
    numberOfAttempts,
    _id: _idActivity,
  } = getActivity(PHASES.classification, 2)
  const { submitProgress } = useProgress()
  const description = Array.isArray(rawDescription)
    ? rawDescription[0]
    : rawDescription
  const { speak } = useSpeech(description)

  const score = insigniesScore.reduce((sum, val) => sum + val, 0)

  const handlePushKey = () => {
    setShakeKey(shakeKey + 1)
  }

  const giveIncorrectMessage = async () => {
    const incorrectAssociations = [
      'Eso no es lo que buscas, intenta de nuevo.',
      '¡Ups! Parece que elegiste la opción equivocada.',
      'Esa no es la respuesta correcta, ¡inténtalo de nuevo!',
      '¡Casi! Pero esa no es la asociación correcta.',
      'Esa opción no corresponde, intenta otra vez.',
      'Parece que esa no es la correcta, ¡sigue intentando!',
      '¡Eso no es! Prueba con otra opción.',
      '¡Casi lo logras! Pero esa no es la correcta.',
    ]
    const randomChoosedMessage =
      incorrectAssociations[getRandom(incorrectAssociations.length)]
    await speak(randomChoosedMessage)
  }

  const giveCorrectMessage = async () => {
    const congratulationMessages = [
      '¡Muy bien! Has acertado.',
      '¡Excelente! Lo hiciste genial.',
      '¡Eso es correcto! Sigue así.',
      '¡Perfecto! Eres increíble.',
      '¡Buen trabajo! Lo has logrado.',
      '¡Felicidades! Elegiste la respuesta correcta.',
      '¡Increíble!',
      '¡Bravo! Acertaste',
      '¡Fantástico! Sigue demostrando tus habilidades.',
      '¡Genial! Lo estás haciendo excelente.',
    ]
    const randomChoosedMessage =
      congratulationMessages[getRandom(congratulationMessages.length)]
    await speak(randomChoosedMessage)
  }

  const giveScore = () => {
    // Estampilla amarilla: al completar nivel 2 (índice 1)
    if (index === 1) {
      setInsigniesScore(prev => {
        const newScore = [...prev]
        newScore[0] = 1 // ⬅️ Marca estampilla amarilla como obtenida
        return newScore
      })
    }

    // Estampilla azul: al completar nivel 4 (índice 3)
    if (index === 3) {
      setInsigniesScore(prev => {
        const newScore = [...prev]
        newScore[1] = 1 // ⬅️ Marca estampilla azul como obtenida
        return newScore
      })
    }

    // Estampilla morada: al completar nivel 6 (índice 5)
    if (index === 5) {
      setInsigniesScore(prev => {
        const newScore = [...prev]
        newScore[2] = 1 // ⬅️ Marca estampilla morada como obtenida
        return newScore
      })
    }
  }

  const handleShake = (ref, duration = 800) => {
    if (ref && typeof ref.shake === 'function') {
      try {
        ref.shake(duration)
      } catch (error) {
        console.error('Error al ejecutar la animación de shake:', error)
      }
    } else {
      console.warn("Referencia inválida o el método 'shake' no está disponible.")
    }
  }

  const incorrect = () => {
    setTotalErrors(totalError + 1)
    setIncorrects(incorrects + 1)
    giveIncorrectMessage()
    setErrorCount(prev => {
      const newCount = prev + 1
      if (newCount >= numberOfAttempts) {
        const body = {
          _idActivity,
          approved: false,
          numberOfError: totalError + 1,
          endedAt: new Date().toISOString(),
          score,
        }
        console.warn(`❌ Fallaste en nivel ${index + 1}. Enviando datos:`, body)
        submitProgress(body)
        if (index > 0) {
          setIndex(index - 1)
          console.log(`⬅️ Retrocediendo de nivel ${index + 1} a nivel ${index}`)
        } else {
          setStartedAt(new Date().toISOString())
          console.log('🔄 Nivel 0: Reiniciando sin retroceder')
        }
        handlePushKey()
        return 0 // Resetear contador de errores
      }
      return newCount
    })
  }

  const correct = () => {
    setCorrects(corrects + 1)
    setErrorCount(0)
    giveCorrectMessage()
    giveScore()

    if (index === 5) {
      const finalScore = 3
      const body = {
        _idActivity,
        approved: true,
        numberOfError: totalError,
        startedAt,
        endedAt: new Date().toISOString(),
        score: finalScore,
      }
      console.warn('🎉 Actividad completada. Enviando progreso:', body)
      submitProgress(body)
    }
    setIndex(index + 1)
    handlePushKey()
  }

  const handleResponse = async (isAscerted, id, isCompleted) => {
    if (!isAscerted) {
      incorrect()
      return
    }
    if (!isCompleted) {
      giveCorrectMessage()
      return
    }
    correct()
  }

  const config = {
    reference: require('../../../../assets/ActImg/blender.png'),
    options: [
      {
        id: 1,
        image: require('../../../../assets/ActImg/apple.png'),
        color: 'red',
      },
      {
        id: 2,
        image: require('../../../../assets/ActImg/avocado.png'),
        color: 'green',
      },
      {
        id: 3,
        image: require('../../../../assets/ActImg/bananas.png'),
        color: 'yellow',
      },
      {
        id: 4,
        image: require('../../../../assets/ActImg/blue-apple.png'),
        color: 'blue',
      },
      {
        id: 5,
        image: require('../../../../assets/ActImg/blue-grapes.png'),
        color: 'blue',
      },
      {
        id: 6,
        image: require('../../../../assets/ActImg/blueberries.png'),
        color: 'blue',
      },
      {
        id: 7,
        image: require('../../../../assets/ActImg/cherries.png'),
        color: 'red',
      },
      {
        id: 8,
        image: require('../../../../assets/ActImg/cramberries.png'),
        color: 'red',
      },
      {
        id: 9,
        image: require('../../../../assets/ActImg/green-apple.png'),
        color: 'green',
      },
      {
        id: 10,
        image: require('../../../../assets/ActImg/green-grapes.png'),
        color: 'green',
      },
      {
        id: 11,
        image: require('../../../../assets/ActImg/kiwi.png'),
        color: 'green',
      },
      {
        id: 12,
        image: require('../../../../assets/ActImg/lemon.png'),
        color: 'green',
      },
      {
        id: 13,
        image: require('../../../../assets/ActImg/mango.png'),
        color: 'yellow',
      },
      {
        id: 14,
        image: require('../../../../assets/ActImg/orange-mango.png'),
        color: 'orange',
      },
      {
        id: 15,
        image: require('../../../../assets/ActImg/orange-mandarina.png'),
        color: 'orange',
      },
      {
        id: 16,
        image: require('../../../../assets/ActImg/orange.png'),
        color: 'orange',
      },
      {
        id: 17,
        image: require('../../../../assets/ActImg/passion-fruit.png'),
        color: 'yellow',
      },
      {
        id: 18,
        image: require('../../../../assets/ActImg/pear.png'),
        color: 'green',
      },
      {
        id: 19,
        image: require('../../../../assets/ActImg/pineapple.png'),
        color: 'yellow',
      },
      {
        id: 20,
        image: require('../../../../assets/ActImg/plum.png'),
        color: 'red',
      },
      {
        id: 21,
        image: require('../../../../assets/ActImg/purple-fruit.png'),
        color: 'purple',
      },
      {
        id: 22,
        image: require('../../../../assets/ActImg/purple-grapes.png'),
        color: 'purple',
      },
      {
        id: 23,
        image: require('../../../../assets/ActImg/raspberry.png'),
        color: 'red',
      },
      {
        id: 24,
        image: require('../../../../assets/ActImg/strawberry.png'),
        color: 'red',
      },
      {
        id: 25,
        image: require('../../../../assets/ActImg/yellow-apple.png'),
        color: 'yellow',
      },
      {
        id: 26,
        image: require('../../../../assets/ActImg/yellow-lemon.png'),
        color: 'yellow',
      },
      {
        id: 27,
        image: require('../../../../assets/ActImg/zarzamora.png'),
        color: 'purple',
      },
    ],
  }

  const levelsProps = ['green', 'yellow', 'red', 'blue', 'orange', 'purple']
  const estampillasImages = {
    amarillo: require('../../../../assets/estampillas/estampillaAmarilla.png'),
    azul: require('../../../../assets/estampillas/estampillaAzul.png'),
    morado: require('../../../../assets/estampillas/estampillaMorada.png'),
  }

  //region PANTALLA
  return (
    <ImageBackground
      source={require('../../../../assets/Actfondos/wallpaper7.png')}
      style={styles.container}
    >
      <View style={styles.header}>
        <Text style={styles.instructions1}>{title}</Text>
      </View>
      <View style={styles.innerContainer}>
        <Animatable.View
          ref={handleShakeRef}
          key={shakeKey}
          animation='fadeIn'
          duration={500}
          style={styles.contenedorActividad}
        >
          {index < levelsProps.length ? (
            <BuildClasificationGame
              config={config}
              onSelect={handleResponse}
              correctColorProp={levelsProps[index]}
              Max={index + 2}
            />
          ) : (
            <CelebrationPage navigation={navigation} />
          )}
          <TouchableOpacity
            style={styles.bocinaImg}
            onPress={() => speak(description)}
          >
            <Animatable.Image
              {...animaciones.bocina}
              style={styles.bocinaImg}
              source={require('../../../../assets/bocina2.png')}
            />
          </TouchableOpacity>
        </Animatable.View>
        <BlurView intensity={200} style={styles.blurPuntaje}>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate(RP.classification.three)
            }}
          >
            <Text style={styles.txtpuntaje}>PUNTAJE</Text>
          </TouchableOpacity>
          <View style={styles.viewScore}>
            <Text style={{ fontSize: 40 }}>{score}</Text>
          </View>
          {['amarillo', 'azul', 'morado'].map((color, i) => (
            <View key={color} style={{ flexDirection: 'row' }}>
              <View>
                <Animatable.Image
                  {...(insigniesScore[i] > 0 ? animaciones.rotar : {})}
                  style={[
                    styles.estampillas,
                    { opacity: insigniesScore[i] > 0 ? 1 : 0.3 },
                  ]}
                  source={estampillasImages[color]}
                />
              </View>
              <View
                style={{
                  alignSelf: 'flex-end',
                  flexDirection: 'row',
                }}
              >
                <Text style={styles.txtPuntajeInterno}> x </Text>
                <Text style={styles.txtPuntajeInterno}>{insigniesScore[i]}</Text>
              </View>
            </View>
          ))}
          <ErrorIcon
            style={styles.errorIcon}
            textStyle={styles.errorText}
            errorText={`${errorCount}/${numberOfAttempts}`}
          />
        </BlurView>
      </View>
      <View style={{ alignSelf: 'flex-end' }}></View>
    </ImageBackground>
  )
}
export default Act2C
