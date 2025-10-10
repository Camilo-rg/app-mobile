import { useState, useRef, useEffect, useCallback } from 'react'
import {
  View,
  StyleSheet,
  Image,
  Text,
  ImageBackground,
  TouchableOpacity,
  Animated,
  PanResponder,
} from 'react-native'
import { BlurView } from 'expo-blur'
import * as Animatable from 'react-native-animatable'
import LottieView from 'lottie-react-native'
import { celebracion } from './components/assets'
import { ErrorIcon } from '../../../../components/ErrorIcon/ErrorIcon'

import { RP } from '../../../../utils/constants/routes.constants'

const MAX_ERRORES = 3

const animaciones = {
  animation: 'rotate',
  duration: 3000,
  easing: 'linear',
  iterationCount: 'infinite',
}

const Act2A = ({ navigation }) => {
  const [droppedItems, setDroppedItems] = useState({})
  const [score, setScore] = useState(0)
  const [currentLevel, setCurrentLevel] = useState(1)
  const [completedPairs, setCompletedPairs] = useState(0)
  const [totalCompletedPairs, setTotalCompletedPairs] = useState(0)
  const [gameCompleted, setGameCompleted] = useState(false)
  const dropZonesRef = useRef([])
  const [errores, setErrores] = useState(0)
  const [resetkey, setResetKey] = useState(0)
  const [earnedStamps, setEarnedStamps] = useState({
    amarilla: 0,
    azul: 0,
    morada: 0,
  })

  const levelImages = {
    1: {
      sampleImages: [
        {
          id: 1,
          src: require('../../../../assets/ActImg/narizBN.png'),
          type: 'nariz',
        },
        {
          id: 2,
          src: require('../../../../assets/ActImg/ojoBN.png'),
          type: 'ojo',
        },
      ],
      dragImages: [
        {
          id: 3,
          src: require('../../../../assets/ActImg/narizcolor.png'),
          type: 'nariz',
        },
        {
          id: 4,
          src: require('../../../../assets/ActImg/ojocolor.png'),
          type: 'ojo',
        },
      ],
    },
    2: {
      sampleImages: [
        {
          id: 5,
          src: require('../../../../assets/ActImg/manoBN.png'),
          type: 'mano',
        },
        {
          id: 6,
          src: require('../../../../assets/ActImg/orejaBN.png'),
          type: 'oreja',
        },
        {
          id: 7,
          src: require('../../../../assets/ActImg/bocaBN.png'),
          type: 'boca',
        },
        {
          id: 8,
          src: require('../../../../assets/ActImg/pieBN.png'),
          type: 'pie',
        },
      ],
      dragImages: [
        {
          id: 9,
          src: require('../../../../assets/ActImg/manocolor.png'),
          type: 'mano',
        },
        {
          id: 10,
          src: require('../../../../assets/ActImg/orejacolor.png'),
          type: 'oreja',
        },
        {
          id: 11,
          src: require('../../../../assets/ActImg/bocacolor.png'),
          type: 'boca',
        },
        {
          id: 12,
          src: require('../../../../assets/ActImg/piecolor.png'),
          type: 'pie',
        },
      ],
    },
    3: {
      sampleImages: [
        {
          id: 13,
          src: require('../../../../assets/ActImg/narizBN.png'),
          type: 'nariz',
        },
        {
          id: 14,
          src: require('../../../../assets/ActImg/manoBN.png'),
          type: 'mano',
        },
        {
          id: 15,
          src: require('../../../../assets/ActImg/pieBN.png'),
          type: 'pie',
        },
        {
          id: 16,
          src: require('../../../../assets/ActImg/orejaBN.png'),
          type: 'oreja',
        },
        {
          id: 17,
          src: require('../../../../assets/ActImg/brazoBN.png'),
          type: 'brazo',
        },
        {
          id: 18,
          src: require('../../../../assets/ActImg/cabezaBN.png'),
          type: 'cabeza',
        },
      ],
      dragImages: [
        {
          id: 19,
          src: require('../../../../assets/ActImg/narizcolor.png'),
          type: 'nariz',
        },
        {
          id: 20,
          src: require('../../../../assets/ActImg/orejacolor.png'),
          type: 'oreja',
        },
        {
          id: 21,
          src: require('../../../../assets/ActImg/cabezacolor.png'),
          type: 'cabeza',
        },
        {
          id: 22,
          src: require('../../../../assets/ActImg/manocolor.png'),
          type: 'mano',
        },
        {
          id: 23,
          src: require('../../../../assets/ActImg/brazocolor.png'),
          type: 'brazo',
        },
        {
          id: 24,
          src: require('../../../../assets/ActImg/piecolor.png'),
          type: 'pie',
        },
      ],
    },
  }
  const levelConfig = {
    1: { pairs: 2, pointsPerPair: 10 },
    2: { pairs: 4, pointsPerPair: 15 },
    3: { pairs: 6, pointsPerPair: 20 },
  }

  const getStampCounts = () => {
    return earnedStamps
  }

  const calculateScore = stamps => {
    return stamps.amarilla + stamps.azul + stamps.morada
  }

  const getCurrentLevelImages = () => {
    return levelImages[currentLevel] || levelImages[1]
  }

  const handleDrop = (draggedItem, dropPosition) => {
    return Object.values(dropZonesRef.current).some(zone => {
      if (zone?.type === draggedItem.type) {
        const isWithinZone =
          dropPosition.x >= zone.x &&
          dropPosition.x <= zone.x + zone.width &&
          dropPosition.y >= zone.y &&
          dropPosition.y <= zone.y + zone.height

        if (isWithinZone) {
          setDroppedItems(prev => ({ ...prev, [zone.id]: draggedItem }))
          setCompletedPairs(prev => prev + 1)
          return true
        }
      }
      return false
    })
  }

  const handleFailedDrop = (draggedItem, dropPosition) => {
    // Solo contar error si se soltó dentro de alguna zona pero no era la correcta
    const droppedInWrongZone = Object.values(dropZonesRef.current).some(zone => {
      const isWithinZone =
        dropPosition.x >= zone.x &&
        dropPosition.x <= zone.x + zone.width &&
        dropPosition.y >= zone.y &&
        dropPosition.y <= zone.y + zone.height

      // Si está dentro de una zona pero no es del tipo correcto
      if (isWithinZone && zone.type !== draggedItem.type) {
        return true
      }
      return false
    })

    if (droppedInWrongZone) {
      setErrores(prev => {
        const newErrores = prev + 1
        console.log(`Error ${newErrores}/${MAX_ERRORES}`)
        return newErrores
      })
    }
  }

  const handleMaxErrors = () => {
    if (currentLevel > 1) {
      // Retroceder al nivel anterior
      const previousLevel = currentLevel - 1
      setCurrentLevel(previousLevel)

      setEarnedStamps(prev => {
        const newStamps = { ...prev }

        if (currentLevel === 3) {
          newStamps.morada = 0
          console.log('Perdiste la estampilla morada')
        } else if (currentLevel === 2) {
          newStamps.azul = 0
          console.log('Perdiste la estampilla azul')
        }

        setScore(calculateScore(newStamps))
        return newStamps
      })
      // Reset lvl anterior
      setCompletedPairs(0)
      // Limpiar items dropeados del nivel actual
      setDroppedItems({})
      console.log(`Retrocediendo al nivel ${previousLevel}`)
    } else {
      // si lvl 1, reini lvl
      setDroppedItems({})
      setCompletedPairs(0)

      // lvl 1, si falla pierde todas las estampillas
      setEarnedStamps({
        amarilla: 0,
        azul: 0,
        morada: 0,
      })
      setScore(0)
      console.log(
        'Inténtalo de nuevo - Reiniciando nivel 1 - Perdiste todas las estampillas'
      )
    }

    // Reiniciar contador de errores
    setErrores(0)
    dropZonesRef.current = []
    setResetKey(prev => prev + 1) //forzar re-render
  }

  useEffect(() => {
    const requiredPairs = levelConfig[currentLevel].pairs

    if (errores >= MAX_ERRORES) {
      handleMaxErrors()
      return
    }

    if (completedPairs === requiredPairs && completedPairs > 0) {
      setEarnedStamps(prev => {
        const newStamps = { ...prev }
        if (currentLevel === 1) {
          newStamps.amarilla = 1
          console.log('¡Ganaste la estampilla amarilla!')
        } else if (currentLevel === 2) {
          newStamps.azul = 1
          console.log('¡Ganaste la estampilla azul!')
        } else if (currentLevel === 3) {
          newStamps.morada = 1
          console.log('¡Ganaste la estampilla morada!')
        }
        // Actualizar el puntaje
        setScore(calculateScore(newStamps))
        return newStamps
      })

      setTimeout(() => {
        if (currentLevel < 3) {
          // Limpiar pantalla y avanzar nivel
          setDroppedItems({})
          setCompletedPairs(0)
          setCurrentLevel(prev => prev + 1)
          dropZonesRef.current = [] // Limpiar referencias
        } else {
          setGameCompleted(true)
        }
      }, 1500)
    }
  }, [completedPairs, currentLevel, errores])

  const onDropZoneLayout = (event, img) => {
    // Umeasure para obtener coordenadas absolutas
    event.target.measure((fx, fy, width, height, px, py) => {
      dropZonesRef.current[img.id] = {
        id: img.id,
        type: img.type,
        x: px,
        y: py,
        width,
        height,
      }
    })
  }

  const resetGame = () => {
    setErrores(0)
    setDroppedItems({})
    setScore(0)
    setCurrentLevel(1)
    setCompletedPairs(0)
    setGameCompleted(false)
    setEarnedStamps({
      amarilla: 0,
      azul: 0,
      morada: 0,
    })
    dropZonesRef.current = [] // Limpiar referencias
    setResetKey(prev => prev + 1) // Limpiar referencias
  }

  const currentImages = getCurrentLevelImages() // Obtener imágenes del nivel actual
  const stampCounts = getStampCounts(totalCompletedPairs) // Obtener conteo de estampillas

  const DragDropImg = ({ children, onDropEnd, dragData }) => {
    const position = useRef(new Animated.ValueXY()).current
    const [dragging, setDragging] = useState(false)
    const [originalPosition, setOriginalPosition] = useState({ x: 0, y: 0 })
    const isSuccessfullyDropped = Object.values(droppedItems).some(
      item => item.id === dragData.id
    )

    const panResponder = useRef(
      PanResponder.create({
        onStartShouldSetPanResponder: () => !gameCompleted && !isSuccessfullyDropped,
        onMoveShouldSetPanResponder: () => !gameCompleted && !isSuccessfullyDropped, // Desactiva si ya fue dropeada,

        onPanResponderGrant: () => {
          // Guardar posición original
          setOriginalPosition({
            x: position.x._value,
            y: position.y._value,
          })

          position.setOffset({
            x: position.x._value,
            y: position.y._value,
          })
          position.setValue({ x: 0, y: 0 })
          setDragging(true)
        },
        onPanResponderMove: Animated.event(
          [
            null,
            {
              dx: position.x,
              dy: position.y,
            },
          ],
          { useNativeDriver: false }
        ),
        onPanResponderRelease: (event, gestureState) => {
          position.flattenOffset()
          setDragging(false)

          // Verificar si el drop fue exitoso
          const dropSuccessful = onDropEnd ? onDropEnd(gestureState) : false

          if (!dropSuccessful) {
            handleFailedDrop(dragData, {
              x: gestureState.moveX,
              y: gestureState.moveY,
            })
            // Regresar a posición original con animación
            Animated.spring(position, {
              toValue: originalPosition,
              useNativeDriver: false,
              tension: 150,
              friction: 8,
            }).start()
          } else {
            // Si el drop fue exitoso, resetear la posición para que la imagen
            // en el dropZone se muestre correctamente
            position.setValue({ x: 0, y: 0 })
          }
        },
      })
    ).current

    return (
      <Animated.View
        style={[
          styles.imageContainer,
          {
            transform: position.getTranslateTransform(),
            opacity: dragging ? 0.7 : isSuccessfullyDropped ? 0 : 1, // Ocultar si ya fue dropeada exitosamente
            zIndex: dragging ? 1000 : 1, //encimar a todo
          },
        ]}
        {...panResponder.panHandlers}
      >
        {children}
      </Animated.View>
    )
  }
  const getImageStyle = (index, totalImages) => {
    // Calcular posiciones más naturales basadas en el índice
    const styles = [
      { alignSelf: 'flex-start', marginTop: 10 },
      { alignSelf: 'flex-end', marginTop: 30 },
      { alignSelf: 'center', marginTop: 5 },
      { alignSelf: 'flex-start', marginTop: 25 },
      { alignSelf: 'flex-end', marginTop: 15 },
      { alignSelf: 'center', marginTop: 35 },
    ]
    return styles[index % styles.length] || { alignSelf: 'center' }
  }

  //region PANTALLA
  return (
    <ImageBackground
      key={resetkey}
      source={require('../../../../assets/Actfondos/wallpaper3.png')}
      style={styles.container}
    >
      <View style={{ marginLeft: 40, alignSelf: 'flex-start' }}>
        <Text style={styles.instructions1}>
          Actividad 2: La gran conexion - Nivel {currentLevel}
        </Text>
      </View>
      <View style={styles.innerContainer}>
        <View style={styles.contenedorActividad}>
          <View style={styles.viewInstru2}>
            <Text style={styles.instruction2}>
              Identifica las partes del cuerpo en color y junta con sus
              correspondientes en escala de grises.
            </Text>
            <Image
              source={require('../../../../assets/bocina.png')}
              style={styles.imageBocina}
            />
          </View>
          <View style={styles.viewJuego}>
            <View style={styles.ViewimgBW}>
              {currentImages.sampleImages.map((img, index) => (
                <View
                  key={img.id}
                  style={[getImageStyle(index, currentImages.sampleImages.length)]}
                  onLayout={event => onDropZoneLayout(event, img)}
                >
                  <Image source={img.src} style={styles.image} />
                  {droppedItems[img.id] && (
                    <View style={styles.successContainer}>
                      {/* Imagen principal con animación secuencial */}
                      <Animatable.Image
                        animation='bounceIn'
                        duration={800}
                        easing='ease-out'
                        source={droppedItems[img.id].src}
                        style={[styles.image, styles.overlayImage]}
                        onAnimationEnd={() => {}}
                      />
                      <Animatable.View
                        animation='flash'
                        duration={300}
                        delay={200}
                        iterationCount={3}
                        style={styles.flashEffect}
                      />
                      <Animatable.View
                        animation='fadeInUp'
                        duration={600}
                        delay={400}
                        style={styles.celebrationParticle1}
                      >
                        <Text style={styles.celebrationText}>✨</Text>
                      </Animatable.View>
                      <Animatable.View
                        animation='fadeInDown'
                        duration={600}
                        delay={500}
                        style={styles.celebrationParticle2}
                      >
                        <Text style={styles.celebrationText}>⭐</Text>
                      </Animatable.View>
                      <Animatable.View
                        animation='fadeInLeft'
                        duration={600}
                        delay={600}
                        style={styles.celebrationParticle3}
                      >
                        <Text style={styles.celebrationText}>🌟</Text>
                      </Animatable.View>
                    </View>
                  )}
                </View>
              ))}
            </View>
            <View style={styles.ViewimgColor}>
              {currentImages.dragImages.map((img, index) => {
                return (
                  <View
                    key={img.id}
                    style={[
                      styles.imageContainer,
                      getImageStyle(index, currentImages.dragImages.length),
                    ]}
                  >
                    <DragDropImg
                      key={img.id}
                      dragData={img}
                      onDropEnd={gestureState => {
                        return handleDrop(img, {
                          x: gestureState.moveX,
                          y: gestureState.moveY,
                        })
                      }}
                    >
                      <Image source={img.src} style={styles.image} />
                    </DragDropImg>
                  </View>
                )
              })}
            </View>
          </View>
          {gameCompleted && (
            <View style={styles.overlayGameCompleted}>
              <TouchableOpacity
                style={StyleSheet.absoluteFill}
                onPress={() => navigation.navigate(RP.association.three)}
              >
                <BlurView intensity={180} style={StyleSheet.absoluteFill}>
                  <LottieView
                    source={celebracion}
                    autoPlay
                    loop
                    style={styles.lottie}
                  />
                  <Animatable.Text
                    animation={'rubberBand'}
                    duration={2000}
                    iterationCount={2}
                    style={styles.floatingText}
                  >
                    !Bien hecho!
                  </Animatable.Text>
                </BlurView>
              </TouchableOpacity>
            </View>
          )}
        </View>
        <BlurView intensity={200} style={styles.blurPuntaje}>
          <View>
            <TouchableOpacity
              onPress={() => {
                navigation.navigate(RP.association.three)
              }}
            >
              <Text style={styles.txtpuntaje}>PUNTAJE</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.viewScore}>
            <Text style={{ fontSize: 40 }}>{score}</Text>
          </View>
          <View style={{ flexDirection: 'row' }}>
            <View>
              <Animatable.Image
                {...(stampCounts.amarilla > 0 ? animaciones : {})}
                style={[
                  styles.estampillas,
                  { opacity: stampCounts.amarilla > 0 ? 1 : 0.3 },
                ]}
                source={require('../../../../assets/estampillas/estampillaAmarilla.png')}
              />
            </View>
            <View style={{ alignSelf: 'flex-end', flexDirection: 'row' }}>
              <Text style={styles.txtPuntajeInterno}> x </Text>
              <Text style={styles.txtPuntajeInterno}>{stampCounts.amarilla}</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row' }}>
            <View>
              <Animatable.Image
                {...(stampCounts.azul > 0 ? animaciones : {})}
                style={[
                  styles.estampillas,
                  { opacity: stampCounts.azul > 0 ? 1 : 0.3 },
                ]}
                source={require('../../../../assets/estampillas/estampillaAzul.png')}
              />
            </View>
            <View style={{ alignSelf: 'flex-end', flexDirection: 'row' }}>
              <Text style={styles.txtPuntajeInterno}> x </Text>
              <Text style={styles.txtPuntajeInterno}>{stampCounts.azul}</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row' }}>
            <View>
              <Animatable.Image
                {...(stampCounts.morada > 0 ? animaciones : {})}
                style={[
                  styles.estampillas,
                  { opacity: stampCounts.morada > 0 ? 1 : 0.3 },
                ]}
                source={require('../../../../assets/estampillas/estampillaMorada.png')}
              />
            </View>
            <View style={{ alignSelf: 'flex-end', flexDirection: 'row' }}>
              <Text style={styles.txtPuntajeInterno}> x </Text>
              <Text style={styles.txtPuntajeInterno}>{stampCounts.morada}</Text>
            </View>
          </View>
          <ErrorIcon
            style={styles.errorIcon}
            textStyle={styles.errorText}
            errorText={`${errores}/10`}
          />
        </BlurView>
      </View>
    </ImageBackground>
  )
}

//region STYLES
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF',
  },
  instructions1: {
    fontSize: 30,
    fontFamily: 'Akaju',
    color: '#32cd32',
    textAlign: 'left',
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 10,
  },
  innerContainer: {
    //backgroundColor: 'gray',
    flex: 0.96,
    justifyContent: 'space-between',
    flexDirection: 'row',
    width: '90%',
  },
  contenedorActividad: {
    flex: 0.78,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 30,
    alignContent: 'space-between',
  },
  blurPuntaje: {
    flex: 0.2,
    overflow: 'hidden',
    borderRadius: 30,
    alignItems: 'center',
  },
  viewScore: {
    alignItems: 'center',
    borderWidth: 2,
    width: '50%',
    borderRadius: 20,
  },
  estampillas: {
    width: 55,
    height: 55,
    resizeMode: 'stretch',
  },
  txtpuntaje: {
    fontSize: 24,
    fontFamily: 'Ocean',
    color: '#32cd32',
  },
  txtPuntajeInterno: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#32cd32',
  },
  viewInstru2: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 10,
  },
  instruction2: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  viewJuego: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'stretch',
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  imageBocina: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
    marginLeft: 10,
  },
  imagActivi: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
  },
  ViewimgBW: {
    flex: 1,
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 15,
    marginRight: 5,
    // Usar flexWrap solo cuando sea necesario
    flexWrap: 'wrap',
    flexDirection: 'row',
  },
  ViewimgColor: {
    flex: 1,
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 15,
    marginLeft: 5,
    // Distribución más orgánica
    flexWrap: 'wrap',
    flexDirection: 'row',
    borderLeftWidth: 1,
    borderColor: 'gray',
  },
  dropZoneContainer: {
    padding: 8,
    pointerEvents: 'box-none',
    position: 'relative',
    margin: 6,
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 8,
    resizeMode: 'contain',
    borderColor: '#b8860b',
  },
  successContainer: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  flashEffect: {
    position: 'absolute',
    top: -8,
    left: -5,
    width: 80,
    height: 80,
    backgroundColor: 'rgba(255, 217, 0, 0.55)', // Dorado más vistoso
    borderRadius: 40,
    zIndex: 1,
  },
  celebrationParticle1: {
    position: 'absolute',
    top: -8,
    left: -5,
    zIndex: 3,
  },
  celebrationParticle2: {
    position: 'absolute',
    top: -10,
    right: 2,
    zIndex: 3,
  },
  celebrationParticle3: {
    position: 'absolute',
    bottom: -5,
    left: 25,
    zIndex: 3,
  },
  overlayImage: {
    position: 'absolute',
    top: -8,
    left: -8,
    zIndex: 3,
    // Sombra más dramática
    shadowColor: '#32cd32',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 1.0,
    shadowRadius: 8,
    elevation: 15,
  },
  lottie: {
    width: 700,
    height: 700,
    alignSelf: 'center',
    marginTop: '10%',
    zIndex: 4,
  },
  floatingText: {
    fontSize: 30,
    fontWeight: 'bold',
    color: 'black',
    textAlign: 'center',
    position: 'absolute',
    top: '40%',
    zIndex: 1,
    width: '100%',
  },
  overlayGameCompleted: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 10, // Muy alto para estar encima de todo
  },
  errorIcon: {
    width: 42,
    height: 40,
    marginRight: 10,
  },
  errorText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#d32f2f',
  },
})

export default Act2A
