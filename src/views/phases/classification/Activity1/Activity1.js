import { useRef, useState, useEffect, useCallback } from 'react'
import {
  View,
  StyleSheet,
  PanResponder,
  Image,
  Text,
  ImageBackground,
  TouchableOpacity,
  Animated,
} from 'react-native'
import { BlurView } from 'expo-blur'
import * as Animatable from 'react-native-animatable'
import * as Speech from 'expo-speech'
import LottieView from 'lottie-react-native'
import { Audio } from 'expo-av'
import { useFocusEffect } from '@react-navigation/native'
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

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

const playSound = async soundFile => {
  try {
    const { sound } = await Audio.Sound.createAsync(soundFile)
    await sound.playAsync()
    // Limpiar sonido después de que termine
    sound.setOnPlaybackStatusUpdate(status => {
      if (status.didJustFinish) {
        sound.unloadAsync()
      }
    })
    return sound
  } catch (error) {
    console.error('Error playing sound:', error)
  }
}

const CelebrationPage = () => {
  return (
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
  )
}

//region BuildBagCatch
const BuildBagCatchingGame = ({
  config,
  OnSelect,
  CorrectCategory,
  Max = 13,
  MaxCorrects = 5,
  MaxElementsOnScreen = 4,
  FallingSpeed = 10,
  onWin,
  onLose,
  externalErrorCount = 0,
  onErrorCountChange,
}) => {
  const [category, setCategory] = useState('')
  const [showingImages, setShowingImages] = useState([])
  const [elementsInScreen, setElementsInScreen] = useState([])
  const [bagRef, setBagRef] = useState({ width: 100, height: 100 })
  const [bagPosition, setBagPosition] = useState({ x: 0, y: 200 })
  const [gameArea, setGameArea] = useState({})
  const [correctCatched, setCorrectCatched] = useState(0)

  const bagPositionRef = useRef(bagPosition)
  const correctCategorieRef = useRef(category)
  const gameAreaRef = useRef(gameArea)
  const animationFrameRef = useRef(null)
  const sequenceTimeoutRef = useRef(null)
  const initTimeoutRef = useRef(null)
  const isMountedRef = useRef(true)

  const [isDisabled, setIsDisabled] = useState(true)
  const [isGameBucleRunning, setIsGameBucleRunning] = useState(false)
  const hasTriggeredLoseRef = useRef(false)

  useEffect(() => {
    return () => {
      console.log('🧹 Limpiando BuildBagCatchingGame...')
      isMountedRef.current = false

      // Cancelar animation frame
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
        animationFrameRef.current = null
      }

      // Cancelar timers
      if (sequenceTimeoutRef.current) {
        clearTimeout(sequenceTimeoutRef.current)
        sequenceTimeoutRef.current = null
      }
      if (initTimeoutRef.current) {
        clearTimeout(initTimeoutRef.current)
        initTimeoutRef.current = null
      }

      // Detener speech
      Speech.stop()
      setIsDisabled(true)
      setIsGameBucleRunning(false)
    }
  }, [])

  useEffect(() => {
    gameAreaRef.current = gameArea
  }, [gameArea])

  useEffect(() => {
    bagPositionRef.current = bagPosition
  }, [bagPosition])

  useEffect(() => {
    correctCategorieRef.current = category
  }, [category])

  useEffect(() => {
    hasTriggeredLoseRef.current = false
  }, [CorrectCategory])

  const chooseImagesToUse = () => {
    if (!isMountedRef.current) return

    let choosedCategory
    if (CorrectCategory) {
      choosedCategory = config.objects
        .filter(o => o.categorie === CorrectCategory)
        .slice(0, MaxCorrects)
        .sort(() => Math.random() - 0.5)
      setCategory(CorrectCategory)
    }

    const choosedImages = config.objects
      .sort(() => Math.random() - 0.5)
      .filter(o => o.categorie !== CorrectCategory)
      .slice(0, Max - Math.min(MaxCorrects, Max))

    if (CorrectCategory) {
      choosedImages.push(...choosedCategory)
    }
    choosedImages.sort(() => Math.random() - 0.5)
    setShowingImages(choosedImages)
  }

  const checkCollisions = () => {
    if (!isMountedRef.current) return

    const updates = []

    setElementsInScreen(prevPositions => {
      const remainingPositions = prevPositions.filter(pos => {
        const bagLeft = bagPositionRef.current.x
        const bagRight = bagPositionRef.current.x + bagRef.width
        const bagTop = bagPositionRef.current.y
        const bagBottom = bagPositionRef.current.y + bagRef.height / 5

        const objectLeft = pos.x
        const objectRight = pos.x + 50
        const objectTop = pos.y
        const objectBottom = pos.y + 50

        const isColliding =
          objectRight <= bagRight &&
          objectLeft >= bagLeft &&
          objectBottom > bagTop &&
          objectTop < bagBottom

        if (isColliding) {
          const referedObject = config.objects.find(p => p.id == pos.sourceId)
          const isCorrect = referedObject.categorie == correctCategorieRef.current

          console.log('🎯 Colisión detectada:', {
            categoria: referedObject.categorie,
            correcta: correctCategorieRef.current,
            esCorrecta: isCorrect,
          })

          if (isCorrect) {
            setCorrectCatched(prev => prev + 1)
            console.log('✅ Objeto correcto atrapado')
          } else {
            if (onErrorCountChange) {
              onErrorCountChange(prev => {
                console.log('❌ Error! Contador:', prev + 1)
                return prev + 1
              })
            }
          }
          updates.push(() => OnSelect(isCorrect, pos.sourceId))
        }
        return !isColliding
      })
      return remainingPositions
    })
    updates.forEach(update => update())
  }

  const randomCategorieSelection = () => {
    const randomIndex = Math.floor(Math.random() * config.categories.length)
    const randomCategory = config.categories[randomIndex]
    setCategory(randomCategory)
  }

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderMove: (e, gestureState) => {
      if (isDisabled) return
      const sincronizedGestureState = gestureState.moveX - bagRef.width
      if (sincronizedGestureState <= gameArea.x) return
      setBagPosition({
        x: Math.min(sincronizedGestureState, gameArea.width - 100),
        y: bagPosition.y,
      })
    },
  })
  //region fallingObjects
  const updateFallingObjects = () => {
    if (!isMountedRef.current) return

    setElementsInScreen(prev =>
      prev.map(c => ({
        ...c,
        y: c.y + FallingSpeed / 5,
      })),
    )
    checkCollisions()
  }

  const onBagLayout = event => {
    if (!isMountedRef.current) return
    const { x, y, width, height } = event.nativeEvent.layout
    setBagRef({ x, y, width, height })
  }

  useEffect(() => {
    const initialize = async () => {
      if (!gameArea.width || !gameArea.height || !isMountedRef.current) return

      await chooseImagesToUse()
      if (!CorrectCategory && isMountedRef.current) {
        await randomCategorieSelection()
      }
      if (isMountedRef.current) {
        setIsDisabled(false)
      }
    }
    initialize()
  }, [gameArea])

  useEffect(() => {
    if (correctCatched == MaxCorrects && isMountedRef.current) {
      setIsDisabled(true)
      setIsGameBucleRunning(false) //detener objetos
      onWin()
    }
  }, [correctCatched, MaxCorrects, onWin])

  useEffect(() => {
    if (
      externalErrorCount >= 3 &&
      isMountedRef.current &&
      !hasTriggeredLoseRef.current
    ) {
      hasTriggeredLoseRef.current = true
      setIsDisabled(true)
      setIsGameBucleRunning(false)
      setTimeout(() => {
        if (isMountedRef.current) {
          onLose()
        }
      }, 100)
    }
  }, [externalErrorCount, onLose])

  useEffect(() => {
    if (sequenceTimeoutRef.current) {
      clearTimeout(sequenceTimeoutRef.current)
    }

    sequenceTimeoutRef.current = setTimeout(async () => {
      if (isGameBucleRunning || !isMountedRef.current) return
      await setObjectsSequence()
    }, 10)

    return () => {
      if (sequenceTimeoutRef.current) {
        clearTimeout(sequenceTimeoutRef.current)
      }
    }
  }, [showingImages])

  useEffect(() => {
    if (!isMountedRef.current) return

    const animate = () => {
      if (isMountedRef.current) {
        updateFallingObjects()
        animationFrameRef.current = requestAnimationFrame(animate)
      }
    }

    animationFrameRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [])

  const setObjectsSequence = async () => {
    if (!isMountedRef.current) return

    if (!gameAreaRef.current.width || !gameAreaRef.current.height) {
      await wait(100)
      return
    }

    const getRandomObject = () => {
      const randomIndex = Math.floor(Math.random() * showingImages.length)
      return showingImages[randomIndex]
    }
    while (
      elementsInScreen.length < MaxElementsOnScreen &&
      showingImages.length > 0 &&
      isMountedRef.current
    ) {
      setIsGameBucleRunning(true)
      const currentObject = getRandomObject()

      const maxX = gameAreaRef.current.width - 100
      const randomX = Math.random() * maxX

      const newElement = {
        image: currentObject.image,
        category: currentObject.categorie,
        sourceId: currentObject.id,
        id: `${currentObject.id}-${Math.random()}`,
        x: Math.max(randomX, 0),
        y: 0,
      }
      if (isMountedRef.current) {
        setElementsInScreen(prev => [...prev, newElement])
      }
      const randomWaitTime = Math.max(getRandom(2000), 1900)
      await wait(randomWaitTime)

      if (!isMountedRef.current) {
        console.log('Deteniendo SecuenciaOBJ')
        break
      }
    }

    if (isMountedRef.current) {
      setIsGameBucleRunning(false)
    }
  }

  const onGameAreaLayout = event => {
    if (!isMountedRef.current) return
    const { x, y, width, height } = event.nativeEvent.layout
    setGameArea({ x, y, width, height })
  }
  //region Elementos
  return (
    <View
      style={styles.gameContainerDraw}
      onLayout={event => onGameAreaLayout(event)}
    >
      <View>
        <Text style={styles.subText}>{category}</Text>
      </View>
      {elementsInScreen.map(object => (
        <View
          key={object.id}
          style={[styles.animal, { top: object.y, left: object.x }]}
        >
          <Image source={object.image} style={styles.animal} />
        </View>
      ))}
      <View
        {...panResponder.panHandlers}
        onLayout={event => onBagLayout(event)}
        style={[
          { position: 'absolute', width: 100 },
          {
            transform: [
              { translateX: bagPosition.x },
              { translateY: bagPosition.y },
            ],
          },
        ]}
        id='bag'
      >
        <Image
          source={require('../../../../assets/ActImg/bag.png')}
          style={{ width: 100, height: 100 }}
        />
      </View>
    </View>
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

//region ACT1C
const Act1C = ({ navigation }) => {
  const [index, setIndex] = useState(0)
  const [shakeKey, setShakeKey] = useState(0)
  const handleShakeRef = useRef(null)
  const [insigniesScore, setInsigniesScore] = useState([0, 0, 0])
  const [earnedStamps, setEarnedStamps] = useState([false, false, false])
  const [errorCount, setErrorCount] = useState(0)
  const [isUpdating, setIsUpdating] = useState(false)

  const isMountedRef = useRef(true)
  const speechTimeoutRef = useRef(null)
  const errorTimeoutRef = useRef(null)
  const indexRef = useRef(index)
  const isProcessingLoseRef = useRef(false)

  const [startedAt, setStartedAt] = useState(new Date().toISOString())
  const { getActivity } = useActivity()
  const {
    title,
    description: rawDescription,
    numberOfAttempts,
    _id: _idActivity,
  } = getActivity(PHASES.classification, 1)
  const { submitProgress } = useProgress()
  const description = Array.isArray(rawDescription)
    ? rawDescription[0]
    : rawDescription
  console.log('sonido: ', description)
  const { speak } = useSpeech(description)

  const score = insigniesScore.reduce((sum, count) => sum + count, 0)

  const config = {
    categories: ['Partes Cuerpo', 'Emociones', 'Transportee'],
    objects: [
      {
        id: 1,
        categorie: 'Partes Cuerpo',
        image: require('../../../../assets/ActImg/hand.png'),
      },
      {
        id: 2,
        categorie: 'Partes Cuerpo',
        image: require('../../../../assets/ActImg/ear.png'),
      },
      {
        id: 3,
        categorie: 'Partes Cuerpo',
        image: require('../../../../assets/ActImg/eye.png'),
      },
      {
        id: 4,
        categorie: 'Partes Cuerpo',
        image: require('../../../../assets/ActImg/nose.png'),
      },
      {
        id: 5,
        categorie: 'Partes Cuerpo',
        image: require('../../../../assets/ActImg/lips.png'),
      },
      {
        id: 6,
        categorie: 'Emociones',
        image: require('../../../../assets/ActImg/happy.png'),
      },
      {
        id: 7,
        categorie: 'Emociones',
        image: require('../../../../assets/ActImg/angry.png'),
      },
      {
        id: 8,
        categorie: 'Emociones',
        image: require('../../../../assets/ActImg/sad.png'),
      },
      {
        id: 9,
        categorie: 'Emociones',
        image: require('../../../../assets/ActImg/surprised.png'),
      },
      {
        id: 10,
        categorie: 'Emociones',
        image: require('../../../../assets/ActImg/love.png'),
      },
      {
        id: 11,
        categorie: 'Transporte',
        image: require('../../../../assets/ActImg/bike.png'),
      },
      {
        id: 12,
        categorie: 'Transporte',
        image: require('../../../../assets/ActImg/bycicle.png'),
      },
      {
        id: 13,
        categorie: 'Transporte',
        image: require('../../../../assets/ActImg/car.png'),
      },
      {
        id: 14,
        categorie: 'Transporte',
        image: require('../../../../assets/ActImg/boat.png'),
      },
      {
        id: 15,
        categorie: 'Transporte',
        image: require('../../../../assets/ActImg/plane.png'),
      },
    ],
  }

  const estampillasImages = {
    amarillo: require('../../../../assets/estampillas/estampillaAmarilla.png'),
    azul: require('../../../../assets/estampillas/estampillaAzul.png'),
    morado: require('../../../../assets/estampillas/estampillaMorada.png'),
  }

  useEffect(() => {
    return () => {
      isMountedRef.current = false
      Speech.stop()

      if (speechTimeoutRef.current) {
        clearTimeout(speechTimeoutRef.current)
      }
      if (errorTimeoutRef.current) {
        clearTimeout(errorTimeoutRef.current)
      }
    }
  }, [])

  useEffect(() => {
    indexRef.current = index
  }, [index])

  useFocusEffect(
    useCallback(() => {
      console.log('🟢 Actividad ganó foco')
      isMountedRef.current = true

      // Cleanup cuando la pantalla pierde foco
      return () => {
        console.log('🔴 Actividad perdió foco - Limpiando...')
        isMountedRef.current = false

        // Detener speech
        Speech.stop()

        // Limpiar todos los timers
        if (speechTimeoutRef.current) {
          clearTimeout(speechTimeoutRef.current)
          speechTimeoutRef.current = null
        }
        if (errorTimeoutRef.current) {
          clearTimeout(errorTimeoutRef.current)
          errorTimeoutRef.current = null
        }
        isProcessingLoseRef.current = false
      }
    }, []),
  )

  useEffect(() => {
    console.log('👀 ErrorCount cambió a:', errorCount, '| Index:', index)
    if (
      errorCount >= 3 &&
      isMountedRef.current &&
      !isProcessingLoseRef.current &&
      index < 3
    ) {
      console.log(
        '⚠️ 3 errores detectados! Retrocediendo de nivel',
        index,
        'a',
        index - 1,
      )
      isProcessingLoseRef.current = true

      setTimeout(() => {
        if (isMountedRef.current) {
          handleGameLoseAfterErrors()
          // Reset después de procesar
          setTimeout(() => {
            isProcessingLoseRef.current = false
          }, 500)
        }
      }, 100)
    }
  }, [errorCount, index])

  const handlePushKey = () => {
    if (isMountedRef.current) {
      setShakeKey(prev => prev + 1)
    }
  }

  const giveIncorrectMessage = async () => {
    if (!isMountedRef.current) return

    const incorrectAssociations = [
      '¡Oh no! Ese objeto no pertenece a esta categoría, prueba otra vez.',
      '¡Uy! Ese no es el objeto que estamos buscando.',
      'Parece que no encaja en la categoría, ¡intenta con otro!',
      '¡Casi! Pero ese no va en la bolsa correcta.',
      'Ese objeto no corresponde a esta categoría, ¡sigue intentándolo!',
      '¡No te preocupes! Puedes intentarlo de nuevo.',
      '¡Eso no es lo que buscábamos! Mira bien e inténtalo otra vez.',
      '¡Casi lo consigues! Pero ese no pertenece aquí.',
    ]
    const randomChoosedMessage =
      incorrectAssociations[getRandom(incorrectAssociations.length)]

    try {
      await speak(randomChoosedMessage)
    } catch (error) {
      console.error('Error en voz:', error)
    }
  }

  const giveCorrectMessage = async () => {
    if (!isMountedRef.current) return

    const congratulationMessages = [
      '¡Genial! Atrapaste el objeto correcto.',
      '¡Muy bien! Ese objeto pertenece a la categoría.',
      '¡Perfecto! Lo hiciste estupendamente.',
      '¡Eso es! Este objeto sí va en la bolsa correcta.',
      '¡Fantástico! Estás acertando de lleno.',
      '¡Impresionante! Atrapaste el objeto ideal.',
      '¡Felicidades! Clasificaste correctamente.',
      '¡Bravo! Este objeto pertenece a la categoría.',
      '¡Excelente trabajo! Sigue recogiendo objetos correctos.',
      '¡Buen ojo! Ese es justo el objeto que buscábamos.',
    ]
    const randomChoosedMessage =
      congratulationMessages[getRandom(congratulationMessages.length)]

    try {
      await speak(randomChoosedMessage)
    } catch (error) {
      console.error('Error en voz:', error)
    }
  }

  const giveScore = levelIndex => {
    if (!isMountedRef.current) return

    console.log('🎖️ Dando estampilla para nivel:', levelIndex)

    // Solo dar estampilla si no se ha ganado antes en esta sesión
    if (!earnedStamps[levelIndex]) {
      setEarnedStamps(prev => {
        const newStamps = [...prev]
        newStamps[levelIndex] = true
        console.log('✅ Estampilla ganada:', newStamps)
        return newStamps
      })

      setInsigniesScore(prev => {
        const newScore = [...prev]
        newScore[levelIndex] += 1
        console.log(
          '📊 Nuevo score:',
          newScore,
          '| Total:',
          newScore.reduce((a, b) => a + b, 0),
        )
        return newScore
      })
      // ✅ Ya no necesitamos setScore, se calcula automáticamente
    } else {
      console.log('⚠️ Ya se había ganado esta estampilla antes')
    }
  }

  const cleanupAndNavigate = route => {
    console.log('🧹 Limpiando antes de navegar...')

    // Detener todo inmediatamente
    isMountedRef.current = false

    // Detener speech
    Speech.stop()
    // Limpiar timers
    if (speechTimeoutRef.current) {
      clearTimeout(speechTimeoutRef.current)
      speechTimeoutRef.current = null
    }
    if (errorTimeoutRef.current) {
      clearTimeout(errorTimeoutRef.current)
      errorTimeoutRef.current = null
    }
    // Pequeño delay para asegurar que se detuvo todo
    setTimeout(() => {
      console.log('✅ Navegando a:', route)
      navigation.replace(route)
    }, 50)
  }

  const handleShake = (ref, duration = 800) => {
    if (ref && typeof ref.shake === 'function') {
      try {
        ref.shake(duration)
      } catch (error) {
        console.error('Error al ejecutar la animación de shake:', error)
      }
    }
  }

  const handleGameLose = () => {
    if (!isMountedRef.current || isProcessingLoseRef.current) return
    isProcessingLoseRef.current = true
    handleGameLoseAfterErrors()
    setTimeout(() => {
      isProcessingLoseRef.current = false
    }, 500)
  }

  const win = () => {
    if (!isMountedRef.current) return
    setIsUpdating(true)
    const currentLevel = indexRef.current
    console.log('🏆 Ganó nivel:', currentLevel)

    // Dar estampilla del nivel ACTUAL que acaba de completar
    if (currentLevel < 2) {
      giveScore(currentLevel) // ✅ Pasar el índice del nivel
      // Avanzar al siguiente nivel
      setIndex(prev => prev + 1)
      handlePushKey()
      // Reset de contadores
      setErrorCount(0)
      setIsUpdating(false)
    } else {
      giveScore(currentLevel)
      const finalScore = score + 1
      const body = {
        _idActivity,
        approved: true,
        numberOfErrors: errorCount,
        startedAt,
        endedAt: new Date().toISOString(),
        score: finalScore,
      }
      console.warn('🎉 Actividad completada. Enviando progreso:', body)
      submitProgress(body)
      setIndex(3)
      setIsUpdating(false)
    }
  }

  const handleGameLoseAfterErrors = () => {
    if (!isMountedRef.current) return

    const currentIndex = indexRef.current
    console.log('❌ Perdió nivel:', currentIndex, '- Retrocediendo...')
    const body = {
      _idActivity,
      approved: false,
      numberOfErrors: errorCount,
      startedAt,
      endedAt: new Date().toISOString(),
      score,
    }
    console.warn('❌ Enviando progreso por pérdida:', body)
    submitProgress(body)
    // PERDER la estampilla del nivel actual
    setEarnedStamps(prev => {
      const newStamps = [...prev]
      newStamps[currentIndex] = false
      console.log('💔 Estampilla perdida del nivel', currentIndex)
      return newStamps
    })

    setInsigniesScore(prev => {
      const newScore = [...prev]
      if (newScore[currentIndex] > 0) {
        newScore[currentIndex] -= 1
      }
      console.log(
        '📉 Nuevo score:',
        newScore,
        '| Total:',
        newScore.reduce((a, b) => a + b, 0),
      )
      return newScore
    })
    // Retroceder al nivel anterior si no estamos en el primer nivel
    if (currentIndex > 0) {
      setIndex(currentIndex - 1)
      console.log('⬅️ Retrocediendo a nivel:', currentIndex - 1)
    } else {
      // nivel 0, solo reiniciar el mismo nivel
      console.log('🔄 Nivel 0: Reiniciando sin retroceder')
    }
    handlePushKey()
    errorTimeoutRef.current = setTimeout(() => {
      if (handleShakeRef.current && isMountedRef.current) {
        handleShake(handleShakeRef.current)
      }
    }, 100)
    setErrorCount(0)
  }

  const handleResponse = async isAscerted => {
    if (!isMountedRef.current) return

    Speech.stop()
    if (!isAscerted) {
      giveIncorrectMessage()
    } else {
      giveCorrectMessage()
    }
  }
  //region levels
  const levels = [
    <BuildBagCatchingGame
      key={`level-0-${shakeKey}`}
      OnSelect={handleResponse}
      config={config}
      CorrectCategory='Partes Cuerpo'
      onWin={win}
      onLose={handleGameLose}
      externalErrorCount={errorCount}
      onErrorCountChange={setErrorCount}
      Max={10}
      MaxCorrects={3}
    />,
    <BuildBagCatchingGame
      key={`level-1-${shakeKey}`}
      OnSelect={handleResponse}
      config={config}
      CorrectCategory='Emociones'
      onWin={win}
      onLose={handleGameLose}
      externalErrorCount={errorCount}
      onErrorCountChange={setErrorCount}
      Max={10}
      MaxCorrects={3}
    />,
    <BuildBagCatchingGame
      key={`level-2-${shakeKey}`}
      OnSelect={handleResponse}
      config={config}
      CorrectCategory='Transporte'
      onWin={win}
      onLose={handleGameLose}
      externalErrorCount={errorCount}
      onErrorCountChange={setErrorCount}
      Max={10}
      MaxCorrects={3}
    />,
    <TouchableOpacity
      key={'celebration'}
      style={StyleSheet.absoluteFill}
      onPress={() => navigation.navigate(RP.classification.two)}
    >
      <CelebrationPage />
    </TouchableOpacity>,
  ]

  //region PANTALLA
  return (
    <ImageBackground
      source={require('../../../../assets/Actfondos/wallpaper1.png')}
      style={styles.container}
    >
      <View style={styles.header}>
        <Text style={styles.instructions1}>{title}</Text>
      </View>
      <View style={styles.innerContainer}>
        <Animated.View
          ref={handleShakeRef}
          key={shakeKey}
          animation='fadeIn'
          duration={500}
          style={styles.contenedorActividad}
          pointerEvents={isUpdating ? 'none' : 'auto'}
        >
          {levels[index]}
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
        </Animated.View>
        <BlurView intensity={200} style={styles.blurPuntaje}>
          <TouchableOpacity
            onPress={() => cleanupAndNavigate(RP.classification.two)}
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
                  {...(insigniesScore[i] ? animaciones.rotar : {})}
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
    </ImageBackground>
  )
}
export default Act1C
