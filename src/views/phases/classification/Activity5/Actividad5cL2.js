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
} from 'react-native'
import { useRoute } from '@react-navigation/native'
import styles from '../Activity5/components/appStyle'
import * as Animatable from 'react-native-animatable'
import { BlurView } from 'expo-blur'
import { RP } from '../../../../utils/constants/routes.constants'
import { ErrorIcon } from '../../../../components/ErrorIcon/ErrorIcon'
import { useSpeech } from '../../../../hooks/useSpeech'
import { useActivity } from '../../../../hooks/useActivity'
import { PHASES } from '../../../../utils/constants/phases.constants'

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

const Act5cL2 = ({ navigation }) => {
  const route = useRoute()
  const {
    yellowStamps = 0,
    blueStamps = 0,
    purpleStamps = 0,
    startedAt = new Date().toISOString(),
    totalErrors = 0,
    _idActivity = null,
  } = route?.params || {}
  const scenariosRef = useRef({
    hospital: { id: 'hospital', coords: null },
    classroom: { id: 'classroom', coords: null },
    church: { id: 'church', coords: null },
  })
  const [attempts, setAttempts] = useState(0)
  const [correctPlacements, setCorrectPlacements] = useState(0)
  const [placedItems, setPlacedItems] = useState({})
  const [currentBlueStamps, setCurrentBlueStamps] = useState(blueStamps)
  const { getActivity } = useActivity()
  const { description: rawDescription, title } = getActivity(
    PHASES.classification,
    5,
  )
  const description = Array.isArray(rawDescription)
    ? rawDescription[0]
    : rawDescription
  const { speak } = useSpeech(null)
  const itemRefs = useRef({
    enfermera: new Animated.ValueXY(),
    profesora: new Animated.ValueXY(),
    jeringa: new Animated.ValueXY(),
    cross: new Animated.ValueXY(),
    lapiz: new Animated.ValueXY(),
    priest: new Animated.ValueXY(),
  }).current

  const [items, setItems] = useState([
    {
      id: 'lapiz',
      target: 'classroom',
      initialPan: { x: 0, y: 0 },
      image: require('../../../../assets/act5Img/lapiz.png'),
    },
    {
      id: 'cross',
      target: 'church',
      initialPan: { x: 0, y: 0 },
      image: require('../../../../assets/act5Img/cruz.png'),
    },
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
      id: 'priest',
      target: 'church',
      initialPan: { x: 0, y: 0 },
      image: require('../../../../assets/act5Img/sacerdote.png'),
    },
    {
      id: 'jeringa',
      target: 'hospital',
      initialPan: { x: 0, y: 0 },
      image: require('../../../../assets/act5Img/jeringa.png'),
    },
  ])
  const hospitalRef = useRef(null)
  const classroomRef = useRef(null)
  const churchRef = useRef(null)

  useEffect(() => {
    if (correctPlacements === items.length && items.length > 0) {
      const newBlueStamps = currentBlueStamps + 1
      setCurrentBlueStamps(newBlueStamps)
      setTimeout(() => {
        navigation.navigate(RP.classification.five.three, {
          yellowStamps: yellowStamps,
          blueStamps: newBlueStamps,
          purpleStamps: 0,
          startedAt,
          totalErrors: totalErrors + attempts, // Errores acumulados de L1 + L2
          _idActivity,
        })
      }, 500)
      resetItemsPosition()
      shuffleItems()
      setAttempts(0)
      setCorrectPlacements(0)
      setPlacedItems({})
    } else if (attempts >= 6) {
      console.log('❌ limite intentos, reseteando L2.')
      resetItemsPosition()
      shuffleItems()
      setAttempts(0)
      setCorrectPlacements(0)
      setPlacedItems({})
    }
  }, [correctPlacements, attempts, items.length, blueStamps])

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
          source={require('../../../../assets/Actfondos/wallpaper1.png')}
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
                    alignItems: 'center',
                    justifyContent: 'space-evenly',
                    flexDirection: 'row',
                    zIndex: 3,
                    position: 'relative',
                  }}
                >
                  {items.map(item => {
                    if (placedItems[item.id]) return null
                    return (
                      <Animated.View
                        key={item.id}
                        style={[
                          styles.draggableItem,
                          {
                            transform: [
                              { translateX: itemRefs[item.id].x },
                              { translateY: itemRefs[item.id].y },
                            ],
                          },
                        ]}
                        {...panResponders[item.id].panHandlers}
                      >
                        <Image
                          source={item.image}
                          style={{ width: 60, height: 80, resizeMode: 'contain' }}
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
                <View 
                  ref={hospitalRef} 
                  collapsable={false}
                  style={{ width: 120, height: 120 }}
                >
                  <Image
                    source={require('../../../../assets/act5Img/hospital.png')}
                    style={styles.imageDrop}
                  />
                </View>
                <View 
                  ref={classroomRef} 
                  collapsable={false}
                  style={{ width: 120, height: 120 }}
                >
                  <Image
                    source={require('../../../../assets/act5Img/school.png')}
                    style={styles.imageDrop}
                  />
                </View>
                <View 
                  ref={churchRef} 
                  collapsable={false}
                  style={{ width: 120, height: 120 }}
                >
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
            </View>
            <BlurView intensity={200} style={styles.blurPuntaje}>
              <View>
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate(RP.classification.five.three)
                  }}
                >
                  <Text style={styles.txtpuntaje}>PUNTAJE</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.viewScore}>
                <Text style={{ fontSize: 40 }}>
                  {yellowStamps + currentBlueStamps}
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
                    {...(currentBlueStamps > 0 ? animaciones.rotar : {})}
                    style={[
                      styles.estampillas,
                      { opacity: currentBlueStamps > 0 ? 1 : 0.3 },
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
                  <Text style={styles.txtPuntajeInterno}>{currentBlueStamps}</Text>
                </View>
              </View>
              <View style={{ flexDirection: 'row' }}>
                <View>
                  <Animatable.Image
                    {...(purpleStamps > 0 ? animaciones.rotar : {})}
                    style={[
                      styles.estampillas,
                      { opacity: purpleStamps > 0 ? 1 : 0.3 },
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
                  <Text style={styles.txtPuntajeInterno}>{purpleStamps}</Text>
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
export default Act5cL2
