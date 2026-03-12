import { useRef, useState, useEffect } from 'react'
import {
  View,
  PanResponder,
  Animated,
  Image,
  Text,
  ImageBackground,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native'
import { BlurView } from 'expo-blur'
import * as Animatable from 'react-native-animatable'
import { RP } from '../../../../utils/constants/routes.constants'
import styles from './components/style'
import { ErrorIcon } from '../../../../components/ErrorIcon/ErrorIcon'
import LottieView from 'lottie-react-native'
import celebracion from '../../../../components/Celebration.json'
import { useActivity } from '../../../../hooks/useActivity'
import { useProgress } from '../../../../hooks/useProgress'
import { PHASES } from '../../../../utils/constants/phases.constants'
import { useSpeech } from '../../../../hooks/useSpeech'

const DragAndDropImage = ({ image, onDrop, isActive, resetKey, fixedPosition }) => {
  const position = useRef(new Animated.ValueXY()).current
  const [dragging, setDragging] = useState(false)
  const [isPlaced, setIsPlaced] = useState(false)
  const elementRef = useRef(null)
  const initialPosition = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (resetKey !== undefined) {
      setIsPlaced(false)
      position.setValue({ x: 0, y: 0 })
      initialPosition.current = { x: 0, y: 0 }
    }
  }, [resetKey])

  useEffect(() => {
    if (
      fixedPosition &&
      initialPosition.current.x !== 0 &&
      initialPosition.current.y !== 0
    ) {
      setIsPlaced(true)
      const offsetX = fixedPosition.x - initialPosition.current.x
      const offsetY = fixedPosition.y - initialPosition.current.y
      position.setValue({ x: offsetX, y: offsetY })
    }
  }, [fixedPosition, initialPosition.current.x, initialPosition.current.y])

  // Medir posición inicial cuando el componente se monta
  useEffect(() => {
    if (elementRef.current) {
      elementRef.current.measure((x, y, width, height, pageX, pageY) => {
        initialPosition.current = {
          x: pageX + width / 2,
          y: pageY + height / 2,
        }
      })
    }
  }, [])

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => isActive,
      onPanResponderGrant: () => {
        if (isActive && !isPlaced) {
          if (elementRef.current) {
            elementRef.current.measure((x, y, width, height, pageX, pageY) => {
              initialPosition.current = {
                x: pageX + width / 2,
                y: pageY + height / 2,
              }
            })
          }

          setDragging(true)
          position.setOffset({
            x: position.x._value,
            y: position.y._value,
          })
          position.setValue({ x: 0, y: 0 })
        }
      },
      onPanResponderMove: Animated.event(
        [
          null,
          {
            dx: position.x,
            dy: position.y,
          },
        ],
        { useNativeDriver: false },
      ),
      onPanResponderRelease: (event, gestureState) => {
        if (isActive && !isPlaced) {
          setDragging(false)

          const releaseX = gestureState.moveX
          const releaseY = gestureState.moveY

          elementRef.current?.measure((x, y, width, height, pageX, pageY) => {
            //const absoluteX = event.nativeEvent.pageX
            //const absoluteY = event.nativeEvent.pageY
            const dropPosition = { x: releaseX, y: releaseY }
            const currentElementCenter = {
              x: pageX + width / 2,
              y: pageY + height / 2,
            }
            const result = onDrop(dropPosition, image, currentElementCenter)
            const isCorrect = result.status.includes('Correcto')

            if (isCorrect && result.targetCenter) {
              setIsPlaced(true)
              position.flattenOffset()

              const offsetX = result.targetCenter.x - initialPosition.current.x
              const offsetY = result.targetCenter.y - initialPosition.current.y
              Animated.spring(position, {
                toValue: {
                  x: offsetX,
                  y: offsetY,
                },
                useNativeDriver: false,
                tension: 50,
                friction: 7,
              }).start()
            } else {
              position.flattenOffset()
              Animated.spring(position, {
                toValue: { x: 0, y: 0 },
                useNativeDriver: false,
              }).start()
            }
          })
        }
      },
    }),
  ).current

  return (
    <Animated.View
      ref={elementRef}
      {...(isActive && !isPlaced ? panResponder.panHandlers : {})}
      style={[
        position.getLayout(),
        styles.draggableImage,
        !isActive && styles.disabled,
      ]}
    >
      <Image style={styles.image} source={image.source} />
    </Animated.View>
  )
}
const animaciones = {
  animation: 'rotate',
  duration: 3000,
  easing: 'linear',
  iterationCount: 'infinite',
}
const instru1 =
  'Despues de usar colores o pinturas, debes colocar al frente las combinaciones de colores, ¡vamos!'
const instru2 = 'Intentalo otra vez'

const Act4A = ({ navigation }) => {
  // Arreglo que contiene las mezclas de colores disponibles en la actividad
  const mixes = [
    {
      name: 'rojoamarillo',
      image: require('../../../../assets/ActImg/rojoamarillo.png'),
    },
    {
      name: 'blancorojo',
      image: require('../../../../assets/ActImg/blancorojo.png'),
    },
    {
      name: 'negroblanco',
      image: require('../../../../assets/ActImg/negroblanco.png'),
    },
    {
      name: 'azulrojo',
      image: require('../../../../assets/ActImg/azulrojo.png'),
    },
    {
      name: 'azulamarillo',
      image: require('../../../../assets/ActImg/azulamarillo.png'),
    },
  ]
  // Array de objetos que contiene las imágenes disponibles para arrastrar
  const imageUrls = [
    {
      name: 'Act9-gris',
      source: require('../../../../assets/ActImg/Act9-gris.png'),
    },
    {
      name: 'Act9-morado',
      source: require('../../../../assets/ActImg/Act9-morado.png'),
    },
    {
      name: 'Act9-naranja',
      source: require('../../../../assets/ActImg/Act9-naranja.png'),
    },
    {
      name: 'Act9-rosa',
      source: require('../../../../assets/ActImg/Act9-rosa.png'),
    },
    {
      name: 'Act9-verde',
      source: require('../../../../assets/ActImg/Act9-verde.png'),
    },
  ]
  // Objeto que define las combinaciones correctas entre mezclas y sus imágenes resultantes
  const correctCombinations = {
    rojoamarillo: 'Act9-naranja',
    blancorojo: 'Act9-rosa',
    negroblanco: 'Act9-gris',
    azulrojo: 'Act9-morado',
    azulamarillo: 'Act9-verde',
  }
  const rojoamarilloRef = useRef()
  const blancorojoRef = useRef()
  const negroblancoRef = useRef()
  const azulrojoRef = useRef()
  const azulamarilloRef = useRef()
  //const [errores, setErrores] = useState(0)
  //const [nivelSuperado, setNivelSuperado] = useState(false)

  // Objeto que agrupa todas las referencias de mezclas
  const mixRefs = {
    rojoamarillo: rojoamarilloRef,
    blancorojo: blancorojoRef,
    negroblanco: negroblancoRef,
    azulrojo: azulrojoRef,
    azulamarillo: azulamarilloRef,
  }
  const [dropZones, setDropZones] = useState({})
  const dropZonesRef = useRef({})

  const [correctlyPlacedImages] = useState([])
  const correctlyPlacedImagesRef = useRef(correctlyPlacedImages)
  const [yellowStamp, setYellowStamp] = useState(false)
  const [blueStamp, setBlueStamp] = useState(false)
  const [purpleStamp, setPurpleStamp] = useState(false)

  const [gameProgress, setGameProgress] = useState({
    score: 0,
    level: 1,
    stamps: {
      yellow: false,
      blue: false,
      purple: false,
    },
    unsolvedCombinations: [...mixes],
    currentCombination: null,
    previousCombination: null,
    completedImages: [],
    completedCombinations: [],
    errorCount: 0,
    gameCompleted: false,
    inactiveColors: [],
    resetCounter: 0,
  })
  const [placedImages, setPlacedImages] = useState({})
  const [showCelebration, setShowCelebration] = useState(false)
  const [startedAt, setStartedAt] = useState(new Date().toISOString())
  const { getActivity } = useActivity()
  const {
    title,
    numberOfAttempts,
    _id: _idActivity,
  } = getActivity(PHASES.association, 4)

  const { submitProgress } = useProgress()

  const { speak } = useSpeech(instru1)

  /* useEffect(() => {
    if(err)
  },[]) */

  useEffect(() => {
    const { completedImages, gameCompleted } = gameProgress

    const updatedStamps = {
      yellow: completedImages.length >= 1,
      blue: completedImages.length >= 3,
      purple: gameCompleted,
    }

    setGameProgress(prev => ({
      ...prev,
      stamps: updatedStamps,
    }))
  }, [gameProgress.completedImages.length, gameProgress.gameCompleted])

  useEffect(() => {
    const { stamps } = gameProgress

    let newScore = 0
    if (stamps.yellow) newScore += 1
    if (stamps.blue) newScore += 1
    if (stamps.purple) newScore += 1

    // Solo actualiza si el score cambió
    if (newScore !== gameProgress.score) {
      setGameProgress(prev => ({
        ...prev,
        score: newScore,
      }))
    }
  }, [gameProgress.stamps])

  useEffect(() => {
    if (
      gameProgress.level === 5 &&
      gameProgress.completedCombinations.length === mixes.length &&
      !gameProgress.gameCompleted
    ) {
      setGameProgress(prev => ({
        ...prev,
        gameCompleted: true,
      }))
    }
  }, [
    gameProgress.completedCombinations.length,
    gameProgress.level,
    gameProgress.gameCompleted,
  ])

  useEffect(() => {
    if (gameProgress.gameCompleted && !showCelebration) {
      const body = {
        _idActivity,
        approved: true,
        numberOfErrors: gameProgress.errorCount,
        startedAt,
        endedAt: new Date().toISOString(),
        score: gameProgress.score,
      }
      console.warn('🎉 Juego completado. Enviando progreso:', body)
      submitProgress(body)
      const celebrationTimer = setTimeout(() => {
        setShowCelebration(true)
      }, 1500)

      return () => clearTimeout(celebrationTimer)
    }
  }, [gameProgress.gameCompleted, showCelebration])

  // useEffect para actualizar la referencia de dropZones cada vez que cambia dropZones
  useEffect(() => {
    dropZonesRef.current = dropZones
  }, [dropZones])

  // useEffect para actualizar la referencia de correctlyPlacedImages cada vez que cambia correctlyPlacedImages
  useEffect(() => {
    correctlyPlacedImagesRef.current = correctlyPlacedImages
  }, [correctlyPlacedImages])

  // useEffect para actualizar las estampillas obtenidas basado en el puntaje
  useEffect(() => {
    const { yellow, blue, purple } = gameProgress.stamps

    setYellowStamp(yellow)
    setBlueStamp(blue)
    setPurpleStamp(purple)
  }, [gameProgress.stamps])

  useEffect(() => {
    const initializeFirstCombination = async () => {
      if (
        gameProgress.level >= 1 &&
        gameProgress.level <= 4 &&
        !gameProgress.currentCombination
      ) {
        if (gameProgress.unsolvedCombinations.length > 0) {
          const randomIndex = Math.floor(
            Math.random() * gameProgress.unsolvedCombinations.length,
          )
          const combination = gameProgress.unsolvedCombinations[randomIndex]

          setGameProgress(prev => ({
            ...prev,
            currentCombination: combination,
            dropZones: {},
          }))
          await new Promise(resolve => setTimeout(resolve, 1000))

          if (combination && mixRefs[combination.name]?.current) {
            await measureDropZone(combination.name)
          }
        }
      }
    }

    initializeFirstCombination()
  }, [gameProgress.level])

  const measureDropZone = async name => {
    let attempts = 0
    const maxAttempts = 5

    while (attempts < maxAttempts) {
      const result = await new Promise(resolve => {
        const measurementTimeout = setTimeout(() => {
          resolve({ success: false, error: 'timeout' })
        }, 500)

        mixRefs[name].current?.measure((x, y, width, height, pageX, pageY) => {
          clearTimeout(measurementTimeout)
          if (pageX > 0 && pageY > 0 && width > 0 && height > 0) {
            resolve({
              success: true,
              measurements: { pageX, pageY, width, height },
            })
          } else {
            resolve({
              success: false,
              error: 'invalid measurements',
            })
          }
        })
      })

      if (result.success) {
        const { pageX, pageY, width, height } = result.measurements
        const margin = 50
        const dropZone = {
          x: pageX,
          y: pageY,
          width: width + margin,
          height,
        }

        if (dropZone.x > 0 && dropZone.y > 0) {
          if (gameProgress.level < 5) {
            setDropZones({ [name]: dropZone })
            dropZonesRef.current = { [name]: dropZone }
          } else {
            setDropZones(prevState => ({
              ...prevState,
              [name]: dropZone,
            }))
            dropZonesRef.current = {
              ...dropZonesRef.current,
              [name]: dropZone,
            }
          }
          return true
        }
      }

      attempts++
      if (attempts < maxAttempts) {
        await new Promise(resolve => setTimeout(resolve, 500))
      }
    }
    return false
  }

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (
        gameProgress.level >= 1 &&
        gameProgress.level <= 4 &&
        gameProgress.currentCombination
      ) {
        if (mixRefs[gameProgress.currentCombination.name]?.current) {
          // Limpiar zonas anteriores antes de medir la nueva
          setDropZones({})
          dropZonesRef.current = {}
          measureDropZone(gameProgress.currentCombination.name)
        }
      } else if (gameProgress.level === 5) {
        mixes.forEach(mix => {
          if (mixRefs[mix.name]?.current) {
            measureDropZone(mix.name)
          }
        })
      }
    }, 1000)

    return () => clearTimeout(timeoutId)
  }, [gameProgress.level, gameProgress.currentCombination])

  const isDropInCorrectZone = (dropZone, elementPosition) => {
    if (!dropZone) {
      return false // Retorna false si no se define la zona de drop
    }
    const { height, width, x, y } = dropZone // Desestructura las propiedades de dropZone
    const elementX = Math.round(elementPosition.x) // Redondea la posición X del elemento
    const elementY = Math.round(elementPosition.y) // Redondea la posición Y del elemento

    // Verifica si la posición X está dentro del rango de la zona de drop
    const isXInRange = elementX >= x && elementX <= x + width
    // Verifica si la posición Y está dentro del rango de la zona de drop
    const isYInRange = elementY >= y && elementY <= y + height

    return isXInRange && isYInRange // Retorna true si ambas condiciones son verdaderas
  }
  //region handleDrop
  const handleDrop = (elementPosition, image) => {
    let resultObject = { status: '', targetCenter: null }
    let shouldSpeakInstru2 = false

    // Calcular ANTES de setGameProgress para nivel 5
    const correctDropZoneName = Object.keys(correctCombinations).find(
      key => correctCombinations[key] === image.name,
    )

    if (gameProgress.level === 5 && correctDropZoneName) {
      let droppedZoneName = null

      for (const zoneName of Object.keys(correctCombinations)) {
        const zone = dropZonesRef.current[zoneName]
        if (isDropInCorrectZone(zone, elementPosition)) {
          droppedZoneName = zoneName
          break
        }
      }

      if (
        droppedZoneName === correctDropZoneName &&
        !gameProgress.completedCombinations.includes(correctDropZoneName)
      ) {
        const targetZone = dropZonesRef.current[correctDropZoneName]
        if (targetZone) {
          const targetCenterX = targetZone.x + targetZone.width / 2
          const targetCenterY = targetZone.y + targetZone.height / 2

          resultObject.targetCenter = {
            x: targetCenterX,
            y: targetCenterY,
          }
          resultObject.status = 'Correcto'
        }
      }
    }

    setGameProgress(prev => {
      const isLevelOne4 = prev.level >= 1 && prev.level <= 4
      const isLevel5 = prev.level === 5

      if (isLevelOne4 && prev.currentCombination) {
        const dropZoneName = prev.currentCombination.name
        const dropZone = dropZonesRef.current[dropZoneName]
        const expectedImageName = correctCombinations[dropZoneName]
        const isCorrectZone = isDropInCorrectZone(dropZone, elementPosition)

        if (!isCorrectZone) {
          resultObject.status = 'Fuera de zona'
          return prev
        }
        //Si esta en zona, verifico si img correcta
        if (expectedImageName === image.name) {
          resultObject.status = 'Correcto (Nivel 1-4)'

          const remainingCombinations = prev.unsolvedCombinations.filter(
            c => c.name !== dropZoneName,
          )
          const newCombination =
            remainingCombinations.length > 0
              ? remainingCombinations[
                  Math.floor(Math.random() * remainingCombinations.length)
                ]
              : null

          return {
            ...prev,
            completedImages: [...prev.completedImages, image.name],
            unsolvedCombinations: remainingCombinations,
            currentCombination: newCombination,
            previousCombination: prev.currentCombination,
            errorCount: 0,
            level: prev.level + 1,
          }
        } else {
          resultObject.status = 'Incorrecto'
          const newErrorCount = prev.errorCount + 1
          if (newErrorCount < numberOfAttempts) {
            return { ...prev, errorCount: newErrorCount }
          } else {
            shouldSpeakInstru2 = true
            const body = {
              _idActivity,
              approved: false,
              numberOfErrors: newErrorCount,
              startedAt,
              endedAt: new Date().toISOString(),
              score: prev.score,
            }
            console.warn(
              `❌ Fallaste en nivel ${prev.level}. Cambiando combinación. Enviando datos:`,
              body,
            )
            submitProgress(body)

            const remainingCombinations = prev.unsolvedCombinations
            const newCombination =
              remainingCombinations.length > 1
                ? remainingCombinations.filter(
                    c => c.name !== prev.currentCombination.name,
                  )[Math.floor(Math.random() * (remainingCombinations.length - 1))]
                : prev.currentCombination

            return {
              ...prev,
              errorCount: 0,
              currentCombination: newCombination,
              previousCombination: prev.currentCombination,
              level: newCombination ? prev.level : 5,
            }
          }
        }
        //region NIVEL 5
      } else if (isLevel5) {
        const correctDropZoneName = Object.keys(correctCombinations).find(
          key => correctCombinations[key] === image.name,
        )
        if (!correctDropZoneName) {
          resultObject.status = 'Sin zona asociada'
          return prev
        }
        let droppedInAnyZone = false
        let droppedZoneName = null

        for (const zoneName of Object.keys(correctCombinations)) {
          const zone = dropZonesRef.current[zoneName]
          if (isDropInCorrectZone(zone, elementPosition)) {
            droppedInAnyZone = true
            droppedZoneName = zoneName
            break
          }
        }
        // Si NO se soltó en ninguna zona, no hacer nada
        if (!droppedInAnyZone) {
          resultObject.status = 'Fuera de zona'
          return prev
        }

        // Si se soltó en la zona CORRECTA para esta imagen
        if (droppedZoneName === correctDropZoneName) {
          if (!prev.completedCombinations.includes(correctDropZoneName)) {
            resultObject.status = 'Correcto'

            const targetZone = dropZonesRef.current[correctDropZoneName]
            if (targetZone) {
              const margin = 50
              const actualWidth = targetZone.width - margin
              const targetCenterX = targetZone.x + actualWidth / 2
              const targetCenterY = targetZone.y + targetZone.height / 2

              resultObject.targetCenter = {
                x: targetCenterX,
                y: targetCenterY,
              }
            }
            const updatedCompletedCombinations = [
              ...prev.completedCombinations,
              correctDropZoneName,
            ]
            const updatedInactiveColors = [
              ...prev.inactiveColors,
              correctDropZoneName,
            ]
            const updatedCompletedImages = [...prev.completedImages, image.name]
            const allCompleted = updatedCompletedCombinations.length === mixes.length

            if (allCompleted) {
              return {
                ...prev,
                completedImages: updatedCompletedImages,
                completedCombinations: updatedCompletedCombinations,
                inactiveColors: updatedInactiveColors,
                errorCount: 0,
              }
            } else {
              return {
                ...prev,
                completedImages: updatedCompletedImages,
                completedCombinations: updatedCompletedCombinations,
                inactiveColors: updatedInactiveColors,
                errorCount: 0,
              }
            }
          } else {
            // Ya fue resuelta esta combinación
            resultObject.status = 'Ya Resuelta'
            return prev
          }
        } else {
          resultObject.status = 'Incorrecto'
          const newErrorCount = prev.errorCount + 1
          setPlacedImages({})

          if (newErrorCount >= numberOfAttempts) {
            shouldSpeakInstru2 = true
            const body = {
              _idActivity,
              approved: false,
              numberOfErrors: numberOfAttempts,
              startedAt,
              endedAt: new Date().toISOString(),
              score: prev.score,
            }
            console.warn('❌ Fallaste en nivel 5. Enviando datos:', body)
            submitProgress(body)
            Alert.alert('Reinicio nivel', 'Intentos alcanzados reiniciando..')
            setStartedAt(new Date().toISOString())
            return {
              ...prev,
              errorCount: 0,
              completedCombinations: [],
              inactiveColors: [],
              resetCounter: prev.resetCounter + 1,
            }
          } else {
            return { ...prev, errorCount: newErrorCount }
          }
        }
      }
      return prev
    })
    if (shouldSpeakInstru2) {
      speak(instru2)
    }
    if (resultObject.status.includes('Correcto') && resultObject.targetCenter) {
      setPlacedImages(prev => ({
        ...prev,
        [image.name]: resultObject.targetCenter,
      }))
    }
    return resultObject
  }

  //region PANTALLA
  return (
    <ImageBackground
      source={require('../../../../assets/Actfondos/wallpaper4.png')}
      style={styles.container}
    >
      {showCelebration ? (
        <View style={StyleSheet.absoluteFill}>
          <TouchableOpacity
            style={StyleSheet.absoluteFill}
            onPress={() => navigation.navigate(RP.association.five)}
          >
            <BlurView intensity={180} style={StyleSheet.absoluteFill}>
              <LottieView source={celebracion} autoPlay loop style={styles.lottie} />
              <Animatable.Text
                animation={'rubberBand'}
                duration={2000}
                iterationCount={2}
                style={styles.floatingText}
              >
                ¡Felicidades lo Lograste!
              </Animatable.Text>
            </BlurView>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <View style={{ marginLeft: 40, alignSelf: 'flex-start' }}>
            <Text style={styles.title}>{title}</Text>
          </View>
          <View style={styles.innerContainer}>
            <View style={styles.contenedorActividad}>
              <View style={styles.viewInstru1}>
                <View style={{ flex: 0.2, marginTop: 20 }}>
                  <TouchableOpacity onPress={() => speak(instru1)}>
                    <ImageBackground
                      source={require('../../../../assets/bocina.png')}
                      style={styles.imageBocina}
                    ></ImageBackground>
                  </TouchableOpacity>
                </View>
                <View style={styles.viewInstru2}>
                  <Text style={styles.text1}>{instru1}</Text>
                </View>
              </View>
              <View style={{ flex: 1 }}>
                {gameProgress.level >= 1 &&
                  gameProgress.level <= 4 &&
                  gameProgress.currentCombination && (
                    <View
                      key={`${gameProgress.currentCombination.name}-${Date.now()}`}
                      style={[
                        styles.viewImgs,
                        {
                          opacity: 1,
                          pointerEvents: 'auto',
                        },
                        styles.combinationContainer,
                      ]}
                      isActive={true}
                    >
                      <Image
                        source={gameProgress.currentCombination.image}
                        style={styles.imagActivi}
                      />
                      <View
                        ref={ref => {
                          if (gameProgress.currentCombination?.name) {
                            mixRefs[gameProgress.currentCombination.name].current =
                              ref
                          }
                        }}
                        style={styles.dropZoneSquare}
                      />
                    </View>
                  )}
                {gameProgress.level === 5 && (
                  <>
                    {mixes.map(mix => (
                      <View
                        key={mix.name}
                        style={[
                          styles.viewImgs,
                          {
                            opacity: 1,
                            pointerEvents: 'auto',
                            margin: 10, // Añade un margen para separación
                          },
                          styles.combinationContainer,
                        ]}
                      >
                        <Image source={mix.image} style={styles.imagActivi} />
                        <View
                          ref={ref => {
                            mixRefs[mix.name].current = ref
                          }}
                          style={styles.dropZoneSquare}
                        />
                      </View>
                    ))}
                  </>
                )}
              </View>
              <View style={styles.viewColor}>
                {imageUrls.map((image, index) => {
                  const dropZoneName = Object.keys(correctCombinations).find(
                    key => correctCombinations[key] === image.name,
                  )

                  const isActive =
                    gameProgress.level !== 5 ||
                    !gameProgress.inactiveColors.includes(dropZoneName)

                  return (
                    <DragAndDropImage
                      key={index}
                      image={image}
                      onDrop={handleDrop}
                      isActive={isActive}
                      resetKey={
                        gameProgress.level === 5
                          ? gameProgress.resetCounter
                          : undefined
                      }
                      fixedPosition={placedImages[image.name]}
                    />
                  )
                })}
              </View>
            </View>

            <BlurView intensity={200} style={styles.blurPuntaje}>
              <View>
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate(RP.association.five)
                  }}
                >
                  <Text style={styles.txtpuntaje}>PUNTAJE</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.viewScore}>
                <Text style={{ fontSize: 40 }}>{gameProgress.score}</Text>
              </View>
              <View style={{ flexDirection: 'row' }}>
                <View>
                  <Animatable.Image
                    {...(yellowStamp ? animaciones : {})}
                    style={[styles.estampillas, { opacity: yellowStamp ? 1 : 0.3 }]}
                    source={require('../../../../assets/estampillas/estampillaAmarilla.png')}
                  />
                </View>
                <View style={{ alignSelf: 'flex-end', flexDirection: 'row' }}>
                  <Text style={styles.txtPuntajeInterno}> x </Text>
                  <Text style={styles.txtPuntajeInterno}>{yellowStamp ? 1 : 0}</Text>
                </View>
              </View>
              <View style={{ flexDirection: 'row' }}>
                <View>
                  <Animatable.Image
                    {...(blueStamp ? animaciones : {})}
                    style={[styles.estampillas, { opacity: blueStamp ? 1 : 0.3 }]}
                    source={require('../../../../assets/estampillas/estampillaAzul.png')}
                  />
                </View>
                <View style={{ alignSelf: 'flex-end', flexDirection: 'row' }}>
                  <Text style={styles.txtPuntajeInterno}> x </Text>
                  <Text style={styles.txtPuntajeInterno}>{blueStamp ? 1 : 0}</Text>
                </View>
              </View>
              <View style={{ flexDirection: 'row' }}>
                <View>
                  <Animatable.Image
                    {...(purpleStamp ? animaciones : {})}
                    style={[styles.estampillas, { opacity: purpleStamp ? 1 : 0.3 }]}
                    source={require('../../../../assets/estampillas/estampillaMorada.png')}
                  />
                </View>
                <View style={{ alignSelf: 'flex-end', flexDirection: 'row' }}>
                  <Text style={styles.txtPuntajeInterno}> x </Text>
                  <Text style={styles.txtPuntajeInterno}>{purpleStamp ? 1 : 0}</Text>
                </View>
              </View>
              <ErrorIcon
                style={styles.errorIcon}
                textStyle={styles.errorText}
                errorText={`${gameProgress.errorCount}/${numberOfAttempts}`}
              />
            </BlurView>
          </View>
        </>
      )}
    </ImageBackground>
  )
}

export default Act4A
