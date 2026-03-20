import { useState, useEffect, useRef } from 'react'
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Modal,
  ImageBackground,
  StatusBar,
} from 'react-native'
import * as Speech from 'expo-speech'
import { Audio } from 'expo-av'
import * as Animatable from 'react-native-animatable'
import { BlurView } from 'expo-blur'
import LottieView from 'lottie-react-native'
import { RP } from '../../../../utils/constants/routes.constants'
import styles from './components/styles'
import { ErrorIcon } from '../../../../components/ErrorIcon/ErrorIcon'
import { useProgress } from '../../../../hooks/useProgress'
import { useActivity } from '../../../../hooks/useActivity'
import { PHASES } from '../../../../utils/constants/phases.constants'
import { useSpeech } from '../../../../hooks/useSpeech'
import { Asset } from 'expo-asset'

const celebracion = require('../../../../components/Celebration.json')

const allAnimals = [
  {
    name: 'Perro',
    sound: require('../../../../assets/sounds/perro.m4a'),
    characteristics: ['Ladra', 'Tiene collar'],
    image: require('../../../../assets/ActImg/perro.png'),
  },
  {
    name: 'Cerdo',
    sound: require('../../../../assets/sounds/cerdo.m4a'),
    characteristics: ['Es rosado', 'Come mucho'],
    image: require('../../../../assets/ActImg/cerdo.png'),
  },
  {
    name: 'Vaca',
    sound: require('../../../../assets/sounds/vaca.m4a'),
    characteristics: ['Da leche', 'Tiene Manchitas de color negro'],
    image: require('../../../../assets/ActImg/vaca.png'),
  },
  {
    name: 'Gallo',
    sound: require('../../../../assets/sounds/gallo.m4a'),
    characteristics: ['Canta al amanecer', 'Tiene cresta'],
    image: require('../../../../assets/ActImg/gallo.png'),
  },
  {
    name: 'Oveja',
    sound: require('../../../../assets/sounds/oveja.m4a'),
    characteristics: ['Tiene lana'],
    image: require('../../../../assets/ActImg/oveja.png'),
  },
  {
    name: 'Pato',
    sound: require('../../../../assets/sounds/pato.m4a'),
    characteristics: ['Le gusta nadar'],
    image: require('../../../../assets/ActImg/pato.png'),
  },
  {
    name: 'Caballo',
    sound: require('../../../../assets/sounds/caballo.m4a'),
    characteristics: ['Tiene melena'],
    image: require('../../../../assets/ActImg/caballo.png'),
  },
  {
    name: 'Gato',
    sound: require('../../../../assets/sounds/gato.m4a'),
    characteristics: ['Caza ratones'],
    image: require('../../../../assets/ActImg/gato.png'),
  },
  {
    name: 'Burro',
    sound: require('../../../../assets/sounds/burro.m4a'),
    characteristics: ['Su pelaje es de color gris'],
    image: require('../../../../assets/ActImg/burro.png'),
  },
  {
    name: 'Pavo',
    sound: require('../../../../assets/sounds/pavo.m4a'),
    characteristics: ['Tiene plumas de color negro y café'],
    image: require('../../../../assets/ActImg/pavo.png'),
  },
  {
    name: 'Paloma',
    sound: require('../../../../assets/sounds/paloma.m4a'),
    characteristics: ['Puede volar'],
    image: require('../../../../assets/ActImg/paloma.png'),
  },
  {
    name: 'Gallina',
    sound: require('../../../../assets/sounds/gallina.m4a'),
    characteristics: ['Pone huevos'],
    image: require('../../../../assets/ActImg/gallina.png'),
  },
]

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

const Act1D = ({ navigation }) => {
  const [level, setLevel] = useState(1)
  const [animalCorrect, setAnimalCorrect] = useState(0)
  const [animalCorrectArr, setAnimalCorrectArr] = useState([])
  const [errorCount, setErrorCount] = useState(0)
  const [currentAnimals, setCurrentAnimals] = useState([])
  const [remainingSounds, setRemainingSounds] = useState([])
  const [currentAnimal, setCurrentAnimal] = useState(null)
  const [isAnimalSelectionAllowed, setIsAnimalSelectionAllowed] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [shuffledAnimalsForSounds, setShuffledAnimalsForSounds] = useState([])
  const [modalState, setModalState] = useState(false)
  const [modalVisible, setModalVisible] = useState(false)
  const [arrowModal, setArrowModal] = useState(false)
  const soundRef = useRef(null)
  const [stamps, setStamps] = useState({
    yellow: false,
    blue: false,
    purple: false,
  })
  const [score, setScore] = useState(0)
  const [startedAt, setStartedAt] = useState(new Date().toISOString())
  const { getActivity } = useActivity()
  const {
    title,
    description: rawDescription,
    numberOfAttempts,
    _id: _idActivity,
  } = getActivity(PHASES.denomination, 1)
  const { submitProgress } = useProgress()
  const description = Array.isArray(rawDescription)
    ? rawDescription[0]
    : rawDescription
  const { speak } = useSpeech(null)

  useEffect(() => {
    Audio.setAudioModeAsync({
      allowsRecordingIOS: false,
      playsInSilentModeIOS: true,
      shouldDuckAndroid: true,
      playThroughEarpieceAndroid: false,
      staysActiveInBackground: false,
    }).catch(e => console.error('Error configurando audio:', e))
  }, [])

  useEffect(() => {
    return () => {
      soundRef.current?.unloadAsync().catch(() => {})
      Speech.stop()
    }
  }, [])

  useEffect(() => {
    loadLevelAnimals()
  }, [level])

  useEffect(() => {
    setModalVisible(true)
    setTimeout(() => {
      speak(
        'Vamos a jugar a La granja y sus Animales!. Presiona los audios que se encuentran en la bolsa 1 por 1 y selecciona a qué animal pertenece la característica',
      )
    }, 1500)
  }, [])

  useEffect(() => {
    const yellowPoints = stamps.yellow ? 1 : 0
    const bluePoints = stamps.blue ? 1 : 0
    const purplePoints = stamps.purple ? 1 : 0

    const totalScore = yellowPoints + bluePoints + purplePoints
    setScore(totalScore)
  }, [stamps])

  // Función para cargar algo randmon
  const random = arr => arr[Math.floor(Math.random() * arr.length)]

  // SECCIN DE LOGICA Y FUNCIONALIDAD PRINCIPAL
  const loadLevelAnimals = () => {
    const numAnimals = level * 3
    const selectedAnimals = allAnimals
      .sort(() => 0.5 - Math.random())
      .slice(0, numAnimals)
    setCurrentAnimals(selectedAnimals)

    // Crear una copia de `selectedAnimals` y mezclarla para los botones de sonido
    const shuffledForSounds = [...selectedAnimals].sort(() => 0.5 - Math.random())
    setShuffledAnimalsForSounds(shuffledForSounds)

    // Configurar los nombres de los sonidos restantes usando solo los nombres en `selectedAnimals`
    setRemainingSounds(selectedAnimals.map(animal => animal.name))

    setCurrentAnimal(null)
    setErrorCount(0)
    setIsAnimalSelectionAllowed(false)
  }

  const playSound = async animal => {
    const actionType = Math.floor(Math.random() * 3)
    setIsPlaying(true)
    setCurrentAnimal(animal)
    // Seguridad: Si el sonido se queda trabado, liberar después de 5 segundos
    const safetyTimeout = setTimeout(() => {
      console.log('⚠️ Seguridad: Desbloqueando isPlaying por timeout')
      setIsPlaying(false)
      setIsAnimalSelectionAllowed(true)
    }, 5000)

    try {
      if (soundRef.current) {
        await soundRef.current.unloadAsync().catch(() => {})
        soundRef.current = null
      }
      if (actionType === 0) {
        const asset = Asset.fromModule(animal.sound)
        await asset.downloadAsync()

        console.log(
          '🔊 Reproduciendo:',
          animal.name,
          '| URI:',
          asset.localUri ?? asset.uri,
        )
        const { sound } = await Audio.Sound.createAsync(
          { uri: asset.localUri ?? asset.uri },
          { shouldPlay: true },
          async status => {
            if (status.didJustFinish) {
              clearTimeout(safetyTimeout)
              setIsAnimalSelectionAllowed(true)
              setIsPlaying(false)
              await sound.unloadAsync().catch(() => {})
              soundRef.current = null
            }
            if (status.error) {
              console.error('❌ Error status:', animal.name, status.error)
            }
          },
        )
        soundRef.current = sound
      } else if (actionType === 1) {
        const characteristic =
          animal.characteristics[
            Math.floor(Math.random() * animal.characteristics.length)
          ]
        await speak(characteristic)
        clearTimeout(safetyTimeout)
        setIsAnimalSelectionAllowed(true)
        setIsPlaying(false)
      } else {
        await speak(animal.name)
        clearTimeout(safetyTimeout)
        setIsAnimalSelectionAllowed(true)
        setIsPlaying(false)
      }
    } catch (error) {
      console.error('❌ Error en playSound:', animal.name, error?.message ?? error)
      clearTimeout(safetyTimeout)
      setIsPlaying(false)
      setIsAnimalSelectionAllowed(true)
    }
  }

  const handleAnimalSelection = selectedAnimal => {
    if (selectedAnimal.name === currentAnimal.name) {
      speak(random(['Correcto!', 'Excelente!', 'Muy Bien!']))

      // Ver cuantos animales va seleccionando bien
      if (animalCorrectArr.includes(currentAnimal.name) == false) {
        setAnimalCorrect(animalCorrect + 1)
        setAnimalCorrectArr(prevArr => [...prevArr, currentAnimal.name])
      }

      setRemainingSounds(
        remainingSounds.filter(name => name !== selectedAnimal.name),
      )

      // Deshabilitar selección de animales hasta que se reproduzca un nuevo sonido
      setIsAnimalSelectionAllowed(false)

      // Avanzar al siguiente nivel si todos los sonidos han sido seleccionados
      if (remainingSounds.length === 1) {
        nextLevel()
      }
    } else {
      setIsAnimalSelectionAllowed(false)
      speak('Inténtalo de nuevo!')
      const newErrors = errorCount + 1
      setErrorCount(newErrors)
      if (newErrors >= numberOfAttempts) {
        const body = {
          _idActivity,
          approved: false,
          numberofErrors: newErrors,
          startedAt,
          endedAt: new Date().toISOString(),
          score,
        }
        console.warn(
          '❌ Intento fallido en denominación 1. Enviando progreso:',
          body,
        )
        submitProgress(body)
        if (level === 1) {
          loadLevelAnimals()
        } else {
          if (level === 2) {
            setStamps(prev => ({ ...prev, yellow: false }))
          } else if (level === 3) {
            setStamps(prev => ({ ...prev, blue: false }))
          }
          setLevel(level - 1)
          setErrorCount(0)
        }
      } else {
        setTimeout(() => {
          setIsAnimalSelectionAllowed(true)
        }, 1000) // 1 segundo de delay
      }
    }
  }

  const nextLevel = () => {
    const newLevel = level + 1
    if (level === 1) {
      setStamps(prev => ({ ...prev, yellow: true }))
    } else if (level === 2) {
      setStamps(prev => ({ ...prev, blue: true }))
    } else if (level === 3) {
      setStamps(prev => ({ ...prev, purple: true }))
    }
    if (level >= 3) {
      setModalState(true)
      setLevel(1)
    } else {
      setLevel(newLevel)
      setErrorCount(0)
    }
  }

  // Agrupar animales en filas y columnas
  const getGrid = (items, itemsPerRow) => {
    const rows = []
    for (let i = 0; i < items.length; i += itemsPerRow) {
      rows.push(items.slice(i, i + itemsPerRow))
    }
    return rows
  }

  // Función para mostrar/ocultar flechas del modal
  const arrowPress = () => {
    setArrowModal(true)
    playSound(allAnimals.find(animal => animal.name === 'Perro'))
  }

  // Función para continuar con el juego
  const startGame = (value = null) => {
    if (arrowModal || value) {
      Speech.stop()
      speak('Excelente!... Vamos a jugar!')
      setModalVisible(false)
    }
  }

  //region PANTALLA
  return (
    <ImageBackground
      source={require('../../../../assets/Actfondos/wallpaper4.png')}
      style={styles.container}
    >
      <View
        style={{
          marginLeft: 45,
          alignSelf: 'flex-start',
        }}
      >
        <Text style={styles.instructions1}>{title}</Text>
      </View>
      <View style={styles.innerContainer}>
        <View style={styles.contenedorActividad}>
          <StatusBar hidden={true} />
          <Image
            source={require('../../../../assets/fondo.png')}
            style={styles.backgroundImage}
          />
          <Modal
            animationType='slide'
            transparent={true}
            visible={modalVisible}
            statusBarTranslucent={true}
          >
            <View style={styles.modalContainer}>
              <Animatable.View
                animation='fadeInUp'
                style={styles.modalContentAnimal}
              >
                <Animatable.Text
                  style={styles.titleStyle}
                  animation='fadeInDown'
                  duration={1000}
                >
                  La Granja y sus Animales
                </Animatable.Text>

                <Animatable.View
                  style={styles.borderStyle}
                  animation='bounceIn'
                  duration={1000}
                />

                <Animatable.Text
                  style={styles.messageStyle}
                  animation='fadeInUp'
                  duration={1000}
                >
                  Presiona los audios que se encuentran en la bolsa 1 por 1 y
                  selecciona a qué animal pertenece la característica.
                </Animatable.Text>

                <ImageBackground
                  source={require('../../../../assets/fondoModal.png')}
                  style={styles.background}
                >
                  <View style={styles.animalModalImg}>
                    <View>
                      {arrowModal && (
                        <Animatable.View
                          iterationCount='infinite'
                          direction='alternate'
                          animation={{
                            0: { translateY: 0 },
                            0.5: { translateY: -30 },
                            1: { translateY: 0 },
                          }}
                        >
                          <Image
                            source={require('../../../../assets/flecha.png')}
                            style={[
                              styles.soundImageModal,
                              {
                                transform: [{ scaleX: -1 }],
                              },
                              { marginLeft: 30 },
                            ]}
                          />
                        </Animatable.View>
                      )}
                      <TouchableOpacity onPress={() => startGame()}>
                        <Image
                          source={require('../../../../assets/ActImg/perro.png')}
                          style={{ width: 90, height: 90 }}
                        />
                      </TouchableOpacity>
                    </View>

                    <View>
                      {!arrowModal && (
                        <Animatable.View
                          iterationCount='infinite'
                          direction='alternate'
                          animation={{
                            0: { translateY: 0 },
                            0.5: { translateY: -30 },
                            1: { translateY: 0 },
                          }}
                        >
                          <Image
                            source={require('../../../../assets/flecha.png')}
                            style={styles.soundImageModal}
                          />
                        </Animatable.View>
                      )}

                      <TouchableOpacity
                        style={styles.containerBocinaModal}
                        onPress={() => arrowPress()}
                      >
                        <Image
                          source={require('../../../../assets/bocina.png')}
                          style={styles.soundImageModal}
                        />
                      </TouchableOpacity>
                    </View>
                  </View>
                </ImageBackground>

                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => startGame(true)}
                >
                  <Text style={styles.closeButtonText}>Iniciar</Text>
                </TouchableOpacity>
              </Animatable.View>
            </View>
          </Modal>
          <View style={styles.overlay}></View>
          <View style={styles.animalGrid}>
            {getGrid(currentAnimals, 4).map((row, rowIndex) => (
              <View key={rowIndex} style={styles.animalRow}>
                {row.map((animal, index) => (
                  <View key={animal.name} style={styles.animalContainer}>
                    <TouchableOpacity
                      onPress={() => handleAnimalSelection(animal)}
                      disabled={isPlaying || !isAnimalSelectionAllowed}
                      style={
                        !remainingSounds.includes(animal.name) && {
                          opacity: 0,
                        }
                      }
                    >
                      <Image source={animal.image} style={styles.animalImage} />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            ))}
          </View>

          <View style={styles.soundButtons}>
            {getGrid(shuffledAnimalsForSounds, 3).map((row, rowIndex) => (
              <View key={rowIndex} style={styles.animalRow}>
                {row.map(animal => (
                  <TouchableOpacity
                    key={animal.name}
                    onPress={() => playSound(animal)}
                    disabled={isPlaying || !remainingSounds.includes(animal.name)}
                    style={[
                      styles.soundIcon,
                      !remainingSounds.includes(animal.name) && {
                        opacity: 0,
                      },
                    ]}
                  >
                    <Image
                      source={require('../../../../assets/bocina.png')}
                      style={styles.bocinaImage}
                    />
                  </TouchableOpacity>
                ))}
              </View>
            ))}
          </View>

          <Modal
            animationType='slide'
            transparent={true}
            visible={modalState}
            statusBarTranslucent={true}
          >
            <View style={styles.modalContainer}>
              <View style={styles.modalContent}>
                <LottieView
                  source={celebracion}
                  autoPlay
                  loop
                  style={styles.lottieAnimation}
                />
                <Text style={styles.modalTitle}>¡Felicidades!</Text>
                <Text style={styles.modalMessage}>
                  Has completado el nivel con éxito.
                </Text>
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => {
                    const body = {
                      _idActivity,
                      approved: true,
                      numberofErrors: errorCount,
                      startedAt,
                      endedAt: new Date().toISOString(),
                      score,
                    }
                    console.warn(
                      '🎉 Actividad denominación 1 completada. Enviando progreso:',
                      body,
                    )
                    submitProgress(body)
                    setModalState(false)
                    navigation.navigate(RP.denomination.two)
                  }}
                >
                  <Text style={styles.closeButtonText}>Aceptar</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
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
        </View>
        <BlurView intensity={160} style={styles.blurPuntaje}>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate(RP.denomination.two)
            }}
          >
            <View>
              <Text style={[styles.txtpuntaje]}>PUNTAJE</Text>
            </View>
          </TouchableOpacity>
          <View style={styles.viewScore}>
            <Text style={{ fontSize: 40 }}>{score}</Text>
          </View>
          <View style={{ flexDirection: 'row' }}>
            <View>
              <Animatable.Image
                {...(stamps.yellow > 0 ? animaciones.rotar : {})}
                style={[
                  styles.estampillas,
                  { opacity: stamps.yellow > 0 ? 1 : 0.3 },
                ]}
                source={require('../../../../assets/estampillas/estampillaAmarilla.png')}
              />
            </View>
            <View style={{ alignSelf: 'flex-end', flexDirection: 'row' }}>
              <Text style={styles.txtPuntajeInterno}> x </Text>
              <Text style={styles.txtPuntajeInterno}>{stamps.yellow ? 1 : 0}</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row' }}>
            <View>
              <Animatable.Image
                {...(stamps.blue > 0 ? animaciones.rotar : {})}
                style={[styles.estampillas, { opacity: stamps.blue > 0 ? 1 : 0.3 }]}
                source={require('../../../../assets/estampillas/estampillaAzul.png')}
              />
            </View>
            <View style={{ alignSelf: 'flex-end', flexDirection: 'row' }}>
              <Text style={styles.txtPuntajeInterno}> x </Text>
              <Text style={styles.txtPuntajeInterno}>{stamps.blue ? 1 : 0}</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row' }}>
            <View>
              <Animatable.Image
                {...(stamps.purple > 0 ? animaciones.rotar : {})}
                style={[
                  styles.estampillas,
                  { opacity: stamps.purple > 0 ? 1 : 0.3 },
                ]}
                source={require('../../../../assets/estampillas/estampillaMorada.png')}
              />
            </View>
            <View style={{ alignSelf: 'flex-end', flexDirection: 'row' }}>
              <Text style={styles.txtPuntajeInterno}> x </Text>
              <Text style={styles.txtPuntajeInterno}>{stamps.purple ? 1 : 0}</Text>
            </View>
          </View>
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

export default Act1D
