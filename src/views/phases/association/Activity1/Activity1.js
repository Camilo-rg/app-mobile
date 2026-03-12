import { useRef, useState, useEffect } from 'react'
import {
  View,
  Image,
  Text,
  ImageBackground,
  PanResponder,
  Animated,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native'
import { BlurView } from 'expo-blur'
import LottieView from 'lottie-react-native'
import { celebracion } from './components/assets'
import { useGameLogic } from './components/logic'
import { useActivity } from '../../../../hooks/useActivity'
import { useSpeech } from '../../../../hooks/useSpeech'

import * as Animatable from 'react-native-animatable'

import { styles } from './components/styles'
import { RP } from '../../../../utils/constants/routes.constants'
import { ErrorIcon } from '../../../../components/ErrorIcon/ErrorIcon'
import { PHASES } from '../../../../utils/constants/phases.constants'
import { useProgress } from '../../../../hooks/useProgress'

const animaciones = {
  animation: 'rotate',
  duration: 3000,
  easing: 'linear',
  iterationCount: 'infinite',
}
const instru1 = 'Selecciona el objeto y desliza hasta que encuentres el par correcto'
const instru2 = 'Intenta otra vez'

const Act1A = ({ navigation }) => {
  const { getActivity } = useActivity()
  const {
    title,
    numberOfAttempts,
    _id: _idActivity,
  } = getActivity(PHASES.association, 1)

  const { submitProgress, data } = useProgress()

  const {
    droppedItems,
    score,
    gameCompleted,
    currentImages,
    stampCounts,
    errores,
    resetkey,
    startedAt,
    handleDrop,
    handleFailedDrop,
    onDropZoneLayout,
  } = useGameLogic({ numberOfAttempts, submitProgress, _idActivity })

  console.log('DATOS: ', data)

  const { speak } = useSpeech(instru1)

  useEffect(() => {
    if (errores === 5) speak(instru2)
  }, [errores])

  const DragDropImg = ({ children, onDropEnd, dragData }) => {
    const position = useRef(new Animated.ValueXY()).current
    const [dragging, setDragging] = useState(false)
    const [originalPosition, setOriginalPosition] = useState({ x: 0, y: 0 })
    const isSuccessfullyDropped = Object.values(droppedItems).some(
      item => item.id === dragData.id,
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
          { useNativeDriver: false },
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
      }),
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

  //region PANTALLA
  return (
    <ImageBackground
      key={resetkey} // Forzar re-render al reiniciar
      source={require('../../../../assets/Actfondos/wallpaper7.png')}
      style={styles.container}
    >
      <View style={{ marginLeft: 40, alignSelf: 'flex-start' }}>
        <Text style={styles.instructions1}>{title}</Text>
      </View>
      <View style={styles.innerContainer}>
        <View style={styles.contenedorActividad}>
          <View style={styles.contDescrip}>
            <View style={styles.viewInstru2}>
              <Text style={styles.instruction2}>{instru1}</Text>
              <TouchableOpacity onPress={() => speak(instru1)}>
                <Image
                  source={require('../../../../assets/bocina.png')}
                  style={styles.imageBocina}
                />
              </TouchableOpacity>
            </View>
          </View>
          <View id='act' style={{ flexDirection: 'row' }}>
            <View style={styles.contenedorIzq}>
              <View style={styles.filaDeImagenes}>
                {currentImages.dragImages.map(img => {
                  return (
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
                      <Image style={styles.image} source={img.src} />
                    </DragDropImg>
                  )
                })}
              </View>
            </View>
            <View style={styles.contenedorDer}>
              {currentImages.sampleImages.map(img => (
                <View
                  key={img.id}
                  style={styles.dropZoneContainer}
                  onLayout={event => onDropZoneLayout(event, img)}
                >
                  <Image source={img.src} style={styles.image} />
                  <View
                    style={[
                      styles.dropZone,
                      droppedItems[img.id] && {
                        backgroundColor: 'rgba(0, 255, 0, 0.2)',
                      },
                    ]}
                  >
                    {droppedItems[img.id] && (
                      <Image
                        source={droppedItems[img.id].src}
                        style={[styles.image, { position: 'absolute' }]}
                      />
                    )}
                  </View>
                </View>
              ))}
            </View>
          </View>
          {gameCompleted && (
            <TouchableOpacity
              style={StyleSheet.absoluteFill}
              onPress={() => {
                console.log('=== INICIO NAVEGACIÓN ===')
                const finalScore = score
                console.log('Enviando progreso con score:', finalScore)
                console.log('startedAt:', startedAt)
                submitProgress({
                  _idActivity: _idActivity,
                  approved: true,
                  numberOfErrors: errores,
                  startedAt: startedAt,
                  endedAt: new Date().toISOString(),
                  score: finalScore,
                })
                console.log(
                  'Buscando actividad con PHASES.association:',
                  PHASES.association,
                )
                const nextActivity = getActivity(PHASES.association, 2)
                console.log('nextActivity obtenida:', nextActivity)
                if (nextActivity && nextActivity._id) {
                  console.log('Navegando a actividad 2 con _id:', nextActivity._id)
                  navigation.push(RP.association.two, {
                    activity: nextActivity,
                  })
                } else {
                  console.error('❌ ERROR: nextActivity es null o no tiene _id')
                  console.error('nextActivity:', nextActivity)
                  console.error('PHASES.association:', PHASES.association)
                  console.error('RP.association.two:', RP.association.two)
                  Alert(
                    'No se encontró la siguiente actividad. Por favor contacta soporte.',
                  )
                }
              }}
            >
              <View style={StyleSheet.absoluteFill}>
                <View
                  style={[
                    StyleSheet.absoluteFill,
                    {
                      borderRadius: 30,
                      backgroundColor: 'rgba(255, 255, 255, 0.8)',
                    },
                  ]}
                >
                  <LottieView
                    source={celebracion}
                    autoPlay
                    loop
                    style={styles.lottie}
                    onAnimationFailure={error => {
                      console.log('error lottie', error)
                    }}
                  />
                  <Animatable.Text
                    animation={'rubberBand'}
                    duration={2000}
                    iterationCount={2}
                    style={styles.floatingText}
                  >
                    ¡Felicidades lo Lograste!
                  </Animatable.Text>
                </View>
              </View>
            </TouchableOpacity>
          )}
        </View>
        <BlurView intensity={200} style={styles.blurPuntaje}>
          <View>
            <TouchableOpacity
              onPress={() => {
                const nextActivity = getActivity(PHASES.association, 2)
                console.log('Botón alternativo - nextActivity:', nextActivity)
                if (nextActivity && nextActivity._id) {
                  navigation.push(RP.association.two, {
                    activity: nextActivity,
                  })
                } else {
                  console.error('ERROR: No se encontró la actividad 2')
                  Alert('No se encontró la siguiente actividad')
                }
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
            errorText={`${errores}/${numberOfAttempts}`}
          />
        </BlurView>
      </View>
    </ImageBackground>
  )
}

export default Act1A
