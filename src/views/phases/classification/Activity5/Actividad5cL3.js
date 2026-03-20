import { useRef, useState, useEffect, useMemo } from 'react'
import {
  View,
  ImageBackground,
  PanResponder,
  Animated,
  Text,
  SafeAreaView,
  StatusBar,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native'
import { useRoute } from '@react-navigation/native'
import styles from '../Activity5/components/appStyle'
import * as Animatable from 'react-native-animatable'
import { BlurView } from 'expo-blur'
import LottieView from 'lottie-react-native'
import { celebration } from '../Activity5/components/assets'
import { RP } from '../../../../utils/constants/routes.constants'
import { ErrorIcon } from '../../../../components/ErrorIcon/ErrorIcon'
import { useActivity } from '../../../../hooks/useActivity'
import { useProgress } from '../../../../hooks/useProgress'
import { PHASES } from '../../../../utils/constants/phases.constants'
import { useSpeech } from '../../../../hooks/useSpeech'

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
const Act5cL3 = ({ navigation }) => {
  const route = useRoute()
  const {
    yellowStamps = 0,
    blueStamps = 0,
    purpleStamps = 0,
    startedAt = new Date().toISOString(),
    totalErrors = 0,
    _idActivity = null,
  } = route?.params || {}
  const { submitProgress } = useProgress()
  const [currentPurpleStamps, setCurrentPurpleStamps] = useState(purpleStamps)
  const scenariosRef = useRef({
    hospital: { id: 'hospital', coords: null },
    classroom: { id: 'classroom', coords: null },
    kitchen: { id: 'kitchen', coords: null },
    church: { id: 'church', coords: null },
  })
  const itemRefs = useRef({
    enfermera: new Animated.ValueXY(),
    profesora: new Animated.ValueXY(),
    chef: new Animated.ValueXY(),
    jeringa: new Animated.ValueXY(),
    cross: new Animated.ValueXY(),
    lapiz: new Animated.ValueXY(),
    salero: new Animated.ValueXY(),
    priest: new Animated.ValueXY(),
  }).current
  const [items, setItems] = useState([
    {
      id: 'enfermera',
      target: 'hospital',
      initialPan: { x: 0, y: 0 },
      image: require('../../../../assets/act5Img/enfermeras.png'),
    },
    {
      id: 'profesora',
      target: 'classroom',
      initialPan: { x: 0, y: 0 },
      image: require('../../../../assets/act5Img/profesora.png'),
    },
    {
      id: 'chef',
      target: 'kitchen',
      initialPan: { x: 0, y: 0 },
      image: require('../../../../assets/act5Img/chef.png'),
    },
    {
      id: 'jeringa',
      target: 'hospital',
      initialPan: { x: 0, y: 0 },
      image: require('../../../../assets/act5Img/jeringa.png'),
    },
    {
      id: 'cross',
      target: 'church',
      initialPan: { x: 0, y: 0 },
      image: require('../../../../assets/act5Img/cruz.png'),
    },
    {
      id: 'lapiz',
      target: 'classroom',
      initialPan: { x: 0, y: 0 },
      image: require('../../../../assets/act5Img/lapiz.png'),
    },
    {
      id: 'salero',
      target: 'kitchen',
      initialPan: { x: 0, y: 0 },
      image: require('../../../../assets/act5Img/sal.png'),
    },
    {
      id: 'priest',
      target: 'church',
      initialPan: { x: 0, y: 0 },
      image: require('../../../../assets/act5Img/sacerdote.png'),
    },
  ])
  const [placedItems, setPlacedItems] = useState({})
  const [showCelebration, setShowCelebration] = useState(false)
  const [attempts, setAttempts] = useState(0)
  const [correctPlacements, setCorrectPlacements] = useState(0)
  const { getActivity } = useActivity()
  const { description: rawDescription, title } = getActivity(
    PHASES.classification,
    5,
  )
  const description = Array.isArray(rawDescription)
    ? rawDescription[0]
    : rawDescription
  const { speak } = useSpeech(null)

  const hospitalRef = useRef(null)
  const classroomRef = useRef(null)
  const kitchenRef = useRef(null)
  const churchRef = useRef(null)

  useEffect(() => {
    if (correctPlacements === items.length && items.length > 0) {
      const newPurpleStamps = currentPurpleStamps + 1
      setCurrentPurpleStamps(newPurpleStamps)
      const finalScore = 3
      const body = {
        _idActivity,
        approved: true,
        numberOfErrors: totalErrors + attempts, // Errores totales de L1 + L2 + L3
        startedAt,
        endedAt: new Date().toISOString(),
        score: finalScore,
      }
      console.warn('🎉 Actividad completada. Enviando progreso:', body)
      submitProgress(body)

      setShowCelebration(true)
      resetItemsPosition()
      shuffleItems()
      setAttempts(0)
      setCorrectPlacements(0)
      setPlacedItems({})
    } else if (attempts >= 6) {
      const body = {
        _idActivity,
        approved: false,
        numberOfErrors: totalErrors + attempts, // Errores totales
        startedAt,
        endedAt: new Date().toISOString(),
        score: yellowStamps + blueStamps, // Score parcial (sin morada)
      }
      console.warn('❌ Fallaste en L3. Enviando datos:', body)
      submitProgress(body)
      console.log('❌ limite intentos, reseteando L3')
      resetItemsPosition()
      shuffleItems()
      setAttempts(0)
      setCorrectPlacements(0)
      setPlacedItems({})
    }
  }, [correctPlacements, attempts, items.length, purpleStamps])

  useEffect(() => {
    const measureTime = setTimeout(measureScenarios, 1000)
    return () => clearTimeout(measureTime)
  }, [])

  useEffect(() => {
    return () => {
      Object.values(itemRefs).forEach(ref => {
        ref.stopAnimation()
        ref.setValue({ x: 0, y: 0 })
      })
    }
  }, [])

  const resetItemsPosition = () => {
    items.forEach(item => {
      itemRefs[item.id].setValue({ x: 0, y: 0 })
    })
  }

  const isCorrectPlace = (x, y, item) => {
    const targetId = item.target
    const targetScenario = scenariosRef.current[targetId]
    if (targetScenario?.coords) {
      const { x: sx, y: sy, width, height } = targetScenario.coords
      // Expand hit area slightly (20px) for better UX
      const isCorrect = x >= sx - 20 && x <= sx + width + 20 && y >= sy - 20 && y <= sy + height + 20

      if (isCorrect) {
        setCorrectPlacements(prev => prev + 1)
        setPlacedItems(prev => ({ ...prev, [item.id]: true }))
        return true
      }
    }
    let droppedInWrongScenario = false
    Object.keys(scenariosRef.current).forEach(scenarioKey => {
      if (scenarioKey !== targetId && scenariosRef.current[scenarioKey]?.coords) {
        const {
          x: sx,
          y: sy,
          width,
          height,
        } = scenariosRef.current[scenarioKey].coords
        const isInThisScenario =
          x >= sx && x <= sx + width && y >= sy && y <= sy + height

        if (isInThisScenario) {
          droppedInWrongScenario = true
        }
      }
    })
    if (droppedInWrongScenario) {
      setAttempts(prev => prev + 1)
    }
    return false
  }

  const shuffleItems = () => {
    setItems(prevObjects => {
      const shuffled = [...prevObjects].sort(() => Math.random() - 0.5)
      return shuffled
    })
  }
  const measureScenarios = () => {
    const refs = [
      { ref: hospitalRef, id: 'hospital' },
      { ref: classroomRef, id: 'classroom' },
      { ref: churchRef, id: 'church' },
      { ref: kitchenRef, id: 'kitchen' },
    ]
    refs.forEach(({ ref, id }) => {
      if (ref.current) {
        ref.current.measure((x, y, width, height, pageX, pageY) => {
          if (width > 0) {
            scenariosRef.current[id].coords = { x: pageX, y: pageY, width, height }
          }
        })
      }
    })
  }

  const panResponders = useMemo(() => {
    const responders = {}
    items.forEach(item => {
      responders[item.id] = PanResponder.create({
        onMoveShouldSetPanResponder: () => true,
        onPanResponderGrant: () => {},
        onPanResponderMove: Animated.event(
          [null, { dx: itemRefs[item.id].x, dy: itemRefs[item.id].y }],
          { useNativeDriver: false },
        ),
        onPanResponderRelease: (e, gesture) => {
          const { pageX, pageY } = e.nativeEvent
          const isCorrect = isCorrectPlace(pageX, pageY, item)
          if (!isCorrect) {
            Animated.spring(itemRefs[item.id], {
              toValue: { x: 0, y: 0 },
              useNativeDriver: false,
            }).start()
          }
        },
      })
    })
    return responders
  }, [items.length])

  return (
    <View style={{ flex: 1 }}>
      <StatusBar />
      <SafeAreaView>
        <ImageBackground
          source={require('../../../../assets/Actfondos/wallpaper3.png')}
          style={styles.container}
        >
          <View
            style={{
              flex: 1,
              flexDirection: 'row',
              justifyContent: 'space-between',
              position: 'absolute',
              width: '100%',
              paddingHorizontal: 20,
            }}
          >
            <View style={{ flexDirection: 'column' }}>
              <Text style={styles.text}>{title}</Text>
            </View>
          </View>
          <View style={styles.innerContainer}>
            <View style={styles.activityContainer}>
              <View style={{ flex: 1, marginBottom: 40 }}>
                <View
                  style={{
                    flex: 1,
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'row',
                    zIndex: 3,
                    position: 'relative',
                    width: '100%',
                  }}
                >
                  {items.map(item => {
                    if (placedItems[item.id]) return null
                    return (
                      <Animated.View
                        key={item.id}
                        {...panResponders[item.id].panHandlers}
                        style={[
                          styles.draggableItem,
                          {
                            transform: [
                              { translateX: itemRefs[item.id].x },
                              { translateY: itemRefs[item.id].y },
                            ],
                          },
                        ]}
                      >
                        <Image
                          source={item.image}
                          style={{
                            width: 60,
                            height: 80,
                            resizeMode: 'contain',
                          }}
                        />
                      </Animated.View>
                    )
                  })}
                </View>
                <View
                  style={{
                    flex: 1,
                    position: 'relative',
                    zIndex: 2,
                    marginTop: 50,
                  }}
                >
                  <Image
                    style={styles.carretera}
                    source={require('../../../../assets/act5Img/Carretera.png')}
                  />
                </View>
              </View>
              <View style={styles.contenedorLugares} onLayout={measureScenarios}>
                <View ref={hospitalRef} collapsable={false} style={{ flex: 1 }}>
                  <Image
                    source={require('../../../../assets/act5Img/hospital.png')}
                    style={styles.imageDrop}
                  />
                </View>
                <View ref={classroomRef} collapsable={false} style={{ flex: 1 }}>
                  <Image
                    source={require('../../../../assets/act5Img/school.png')}
                    style={styles.imageDrop}
                  />
                </View>
                <View ref={kitchenRef} collapsable={false} style={{ flex: 1 }}>
                  <Image
                    source={require('../../../../assets/act5Img/kitchen.png')}
                    style={styles.imageDrop}
                  />
                </View>
                <View ref={churchRef} collapsable={false} style={{ flex: 1 }}>
                  <Image
                    source={require('../../../../assets/act5Img/iglesia.png')}
                    style={styles.imageDrop}
                  />
                </View>
              </View>
              <TouchableOpacity
                style={styles.bocinaImg}
                onPress={() => speak(description)}
              >
                <Animatable.Image
                  {...animaciones.bocina}
                  style={styles.bocinaImg}
                  source={require('../../../../assets/bocina3.png')}
                />
              </TouchableOpacity>
              {showCelebration && (
                <View style={styles.overlay}>
                  <TouchableOpacity
                    style={StyleSheet.absoluteFill}
                    onPress={() => {
                      setShowCelebration(false)
                      navigation.navigate(RP.phases)
                    }}
                  >
                    <View style={styles.celebrationCard}>
                      <LottieView
                        source={celebration}
                        autoPlay
                        loop
                        style={styles.lottieAnimation}
                      />
                      <Text style={styles.congratsTitle}>¡Felicidades!</Text>
                      <Text style={styles.congratsSubtitle}>Lo lograste</Text>
                    </View>
                  </TouchableOpacity>
                </View>
              )}
            </View>
            <BlurView intensity={200} style={styles.blurPuntaje}>
              <View>
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate(RP.phases)
                  }}
                >
                  <Text style={styles.txtpuntaje}>PUNTAJE</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.viewScore}>
                <Text style={{ fontSize: 40 }}>
                  {yellowStamps + blueStamps + currentPurpleStamps}
                </Text>
              </View>
              <View style={{ flexDirection: 'row' }}>
                <View>
                  <Animatable.Image
                    {...(yellowStamps > 0 ? animaciones.rotar : {})}
                    style={[
                      styles.estampillas,
                      { opacity: yellowStamps > 0 ? 1 : 0.3 },
                    ]}
                    source={require('../../../../assets/estampillas/estampillaAmarilla.png')}
                  />
                </View>
                <View
                  style={{
                    alignSelf: 'flex-end',
                    flexDirection: 'row',
                  }}
                >
                  <Text style={styles.txtPuntajeInterno}> x </Text>
                  <Text style={styles.txtPuntajeInterno}>{yellowStamps}</Text>
                </View>
              </View>
              <View style={{ flexDirection: 'row' }}>
                <View>
                  <Animatable.Image
                    {...(blueStamps > 0 ? animaciones.rotar : {})}
                    style={[
                      styles.estampillas,
                      { opacity: blueStamps > 0 ? 1 : 0.3 },
                    ]}
                    source={require('../../../../assets/estampillas/estampillaAzul.png')}
                  />
                </View>
                <View
                  style={{
                    alignSelf: 'flex-end',
                    flexDirection: 'row',
                  }}
                >
                  <Text style={styles.txtPuntajeInterno}> x </Text>
                  <Text style={styles.txtPuntajeInterno}>{blueStamps}</Text>
                </View>
              </View>
              <View style={{ flexDirection: 'row' }}>
                <View>
                  <Animatable.Image
                    {...(currentPurpleStamps > 0 ? animaciones.rotar : {})}
                    style={[
                      styles.estampillas,
                      { opacity: currentPurpleStamps > 0 ? 1 : 0.3 },
                    ]}
                    source={require('../../../../assets/estampillas/estampillaMorada.png')}
                  />
                </View>
                <View
                  style={{
                    alignSelf: 'flex-end',
                    flexDirection: 'row',
                  }}
                >
                  <Text style={styles.txtPuntajeInterno}> x </Text>
                  <Text style={styles.txtPuntajeInterno}>{currentPurpleStamps}</Text>
                </View>
              </View>
              <ErrorIcon
                style={styles.errorIcon}
                textStyle={styles.errorText}
                errorText={`${attempts}/6`}
              />
            </BlurView>
          </View>
        </ImageBackground>
      </SafeAreaView>
    </View>
  )
}

export default Act5cL3
