import { useEffect, useRef, useState } from 'react'
import {
  View,
  Image,
  Text,
  ImageBackground,
  PanResponder,
  Animated,
  StyleSheet,
  TouchableOpacity,
} from 'react-native'
import { BlurView } from 'expo-blur'
import LottieView from 'lottie-react-native'
import { celebracion } from './componentes1a/assets'
import { useGameLogic } from './componentes1a/logic'

import * as ScreenOrientation from 'expo-screen-orientation'
import * as Animatable from 'react-native-animatable'

import { styles } from './componentes1a/styles'
import { RP } from '../../../../utils/constants/routes.constants'

export const Act1A = ({ navigation }) => {
  const {
    droppedItems,
    score,
    currentLevel,
    completedPairs,
    totalCompletedPairs,
    gameCompleted,
    currentImages,
    stampCounts,
    levelConfig,
    handleDrop,
    onDropZoneLayout,
  } = useGameLogic()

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

  useEffect(() => {
    navigation.setOptions({
      headerShown: false,
    })
    ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE)

    return () => {
      ScreenOrientation.unlockAsync()
    }
  }, [])

  const animaciones = {
    animation: 'rotate',
    duration: 3000,
    easing: 'linear',
    iterationCount: 'infinite',
  }

  //region PANTALLA
  return (
    <ImageBackground
      source={require('../../../../assets/Actfondos/wallpaper7.png')}
      style={styles.container}
    >
      <View style={{ marginLeft: 40, alignSelf: 'flex-start' }}>
        <Text style={styles.instructions1}>
          Actividad 1: Encuentra el par - Nivel {currentLevel}
        </Text>
      </View>
      <View style={styles.innerContainer}>
        <View style={styles.contenedorActividad}>
          <View style={styles.contDescrip}>
            <View style={styles.viewInstru2}>
              <Text style={styles.instruction2}>
                Selecciona el objeto y desliza hasta que encuentres el par correcto
              </Text>
              <Image
                source={require('../../../../assets/bocina.png')}
                style={styles.imageBocina}
              />
            </View>
          </View>
          <View id='act' style={{ flexDirection: 'row' }}>
            <View style={styles.contenedorIzq}>
              <View style={styles.filaDeImagenes}>
                {currentImages.dragImages.map((img, index) => {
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
            <View style={StyleSheet.absoluteFill}>
              <TouchableOpacity
                style={StyleSheet.absoluteFill}
                onPress={() => navigation.navigate(RP.association.two)}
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
                    ¡Felicidades lo Lograste!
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
                navigation.navigate(RP.association.two)
              }}
            >
              <Text style={styles.txtpuntaje}>PUNTAJE</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.viewScore}>
            <Text style={{ fontSize: 40 }}>{score}</Text>
          </View>
          {/* NUEVO: Mostrar progreso del nivel */}
          <View style={{ marginVertical: 5 }}>
            <Text style={{ fontSize: 16, textAlign: 'center', color: '#06AED5' }}>
              Nivel {currentLevel}: {completedPairs}/
              {levelConfig[currentLevel].pairs}
            </Text>
            <Text style={{ fontSize: 14, textAlign: 'center', color: '#06AED5' }}>
              Total: {totalCompletedPairs}/12 parejas
            </Text>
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
        </BlurView>
      </View>
    </ImageBackground>
  )
}

export default Act1A
