import { useRef, useState, useEffect, useMemo } from 'react'
import {
  View,
  StyleSheet,
  Image,
  Text,
  ImageBackground,
  TouchableOpacity,
} from 'react-native'
import { BlurView } from 'expo-blur'
import * as Animatable from 'react-native-animatable'
import * as Speech from 'expo-speech'
import LottieView from 'lottie-react-native'
import { Audio } from 'expo-av'
import { Path, Svg } from 'react-native-svg'
import { RP } from '../../../../utils/constants/routes.constants'
import styles from './components/styles'
import { ErrorIcon } from '../../../../components/ErrorIcon/ErrorIcon'
import { useActivity } from '../../../../hooks/useActivity'
import { useProgress } from '../../../../hooks/useProgress'
import { PHASES } from '../../../../utils/constants/phases.constants'
import { Asset } from 'expo-asset'

const getRandom = range => {
  return Math.floor(Math.random() * range)
}

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

const speak = message => {
  return new Promise((resolve, reject) => {
    Speech.speak(message, {
      language: 'es-ES',
      pitch: 1.0,
      rate: 1.0,
      onDone: () => resolve(),
      onError: error => reject(error),
    })
  })
}

const CelebrationPage = ({ navigation }) => {
  return (
    <TouchableOpacity
      style={StyleSheet.absoluteFill}
      onPress={() => navigation.navigate(RP.generalization.three)}
    >
      <View style={styles.celebrationContainer}>
        <LottieView
          source={require('../../../../../src/components/Celebration.json')}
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

const BuildGeneralizationSoundGame = ({
  config,
  onSelect,
  Max = 4,
  EnableWelcome = false,
}) => {
  const [animalImages, setAnimalImages] = useState([])
  const [correctAnimal, setCorrectAnimal] = useState({})
  const [isDisabled, setIsDisabled] = useState(true)
  const [soundPlayed, setSoundPlayed] = useState(false)
  const soundRef = useRef(null)
  const isDisabledRef = useRef(true)

  useEffect(() => {
    Audio.setAudioModeAsync({
      allowsRecordingIOS: false,
      playsInSilentModeIOS: true,
      shouldDuckAndroid: true,
      playThroughEarpieceAndroid: false,
      staysActiveInBackground: false,
    }).catch(e => console.error('Error audio session:', e))
    return () => {
      soundRef.current?.unloadAsync().catch(() => {})
      Speech.stop()
    }
  }, [])
  useEffect(() => {
    isDisabledRef.current = isDisabled
  }, [isDisabled])

  const resolveAndPlay = async soundModule => {
    if (soundRef.current) {
      await soundRef.current.unloadAsync().catch(() => {})
      soundRef.current = null
    }
    const asset = Asset.fromModule(soundModule)
    await asset.downloadAsync()

    console.log('🔊 URI usado:', asset.localUri ?? asset.uri)

    const { sound: newSound } = await Audio.Sound.createAsync(
      { uri: asset.localUri ?? asset.uri },
      { shouldPlay: true },
      async status => {
        if (status.didJustFinish) {
          await newSound.unloadAsync().catch(() => {})
          soundRef.current = null
        }
        if (status.error) console.error('❌ Status error:', status.error)
      },
    )
    soundRef.current = newSound
    setSoundPlayed(true)
  }

  const giveWelcomeMessage = async soundFile => {
    await speak(
      '¡Bienvenido al Juego de Sonidos Animales! Escucha el sonido y selecciona el animal correcto.',
    )
    if (!soundFile) return
    try {
      await resolveAndPlay(soundFile)
    } catch (error) {
      console.error('Error en giveWelcomeMessage sound:', error)
    }
  }

  const randomImageSelection = () => {
    const shuffledImages = [...config.animals].sort(() => Math.random() - 0.5)
    const selection = shuffledImages.slice(0, Math.min(Max, shuffledImages.length))
    setAnimalImages(selection)
    return selection
  }

  const handlePlaySound = async sound => {
    Speech.stop()
    if (isDisabledRef.current) return
    if (!sound) return
    try {
      await resolveAndPlay(sound)
    } catch (error) {
      console.error('Error al reproducir sonido:', error)
    }
  }

  const selectAnimalToBeCorrect = animals => {
    const randomIndex = getRandom(animals.length)
    const choosedAnimal = animals[randomIndex]
    setCorrectAnimal(choosedAnimal)
    return choosedAnimal
  }

  const onPickImage = object => {
    if (isDisabled) return
    if (!soundPlayed) return
    if (object.id !== correctAnimal.id) {
      onSelect(false, object.id)
      return
    }
    onSelect(true, object.id)
  }

  const build = () => {
    setSoundPlayed(false)
    const selection = randomImageSelection()
    const correctAnimalSelected = selectAnimalToBeCorrect(selection)
    setIsDisabled(false)
    isDisabledRef.current = false
    if (EnableWelcome) giveWelcomeMessage(correctAnimalSelected.sound)
  }

  useEffect(() => {
    build()
  }, [])

  return (
    <View style={styles.gameContainer}>
      <View
        style={{
          flexDirection: 'row',
          width: '100%',
          justifyContent: 'space-evenly',
        }}
      >
        <TouchableOpacity
          id='bocina-contenedor'
          onPress={() => handlePlaySound(correctAnimal.sound)}
        >
          <Image
            source={require('../../../../assets/bocina.png')}
            id='bocina'
            style={styles.soundImage}
          />
        </TouchableOpacity>
        <View id='animals-container' style={styles.animalsContainer}>
          {animalImages.map(current => (
            <TouchableOpacity key={current.id} onPress={() => onPickImage(current)}>
              <Image source={current.image} style={styles.animal} />
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  )
}

const BuildGeneralizationLineGame = ({
  config,
  OnSelect,
  Max = 3,
  EnableWelcome = false,
  CorrectAnimalId,
}) => {
  const [animal, setAnimal] = useState({})
  const [showingFoods, setShowingFoods] = useState([])
  const [paths, setPaths] = useState([])
  const currentPathRef = useRef([])
  const [isDrawing, setIsDrawing] = useState(false)
  const [imageLayout, setImageLayout] = useState(null)
  const [foodLayouts, setFoodLayouts] = useState([])

  const giveWelcomeMessage = async () => {
    await speak(
      ' ¡Bienvenido al Juego de Conexión Animal! Asocia correctamente cada alimento con su animal trazando líneas.',
    )
  }

  const checkCollisions = (x, y) => {
    for (let i = 0; i < foodLayouts.length; i++) {
      const { x: foodX, y: foodY, width, height, id } = foodLayouts[i]

      if (x >= foodX && x <= foodX + width && y >= foodY && y <= foodY + height) {
        return id
      }
    }
    return null
  }

  const onTouchStart = event => {
    const locationX = event.nativeEvent.locationX
    const locationY = event.nativeEvent.locationY
    const isValidStart = checkIsHoveringAnimalReference(locationX, locationY)
    if (!isValidStart) return
    setIsDrawing(true)
    currentPathRef.current = []
  }

  const checkIsHoveringAnimalReference = (locationX, locationY) => {
    return (
      locationX >= imageLayout.x &&
      locationX <= imageLayout.x + imageLayout.width &&
      locationY >= imageLayout.y &&
      locationY <= imageLayout.y + imageLayout.height
    )
  }

  const onTouchMove = event => {
    if (!isDrawing) return

    const locationX = event.nativeEvent.locationX
    const locationY = event.nativeEvent.locationY

    const newPoint = `${
      currentPathRef.current.length === 0 ? 'M' : ''
    }${locationX.toFixed(0)},${locationY.toFixed(0)} `
    currentPathRef.current.push(newPoint)

    setPaths(prev => [...prev])
  }

  const onTouchEnd = event => {
    if (!isDrawing) return

    const locationX = event.nativeEvent.locationX
    const locationY = event.nativeEvent.locationY

    setIsDrawing(false)
    setPaths(prevPaths => [...prevPaths, currentPathRef.current.join('')])
    const checkOnHover = checkCollisions(locationX, locationY)
    handleTouchFood(checkOnHover)
    setPaths([])
  }

  const handleTouchFood = id => {
    if (!isDrawing || !id) return
    const isCorrect = id === animal.id
    setPaths([])
    OnSelect(isCorrect, id)
  }

  const AnimalSelection = animals => {
    const randomIndex = getRandom(animals.length)
    const choosedAnimal = animals[randomIndex]
    setAnimal(choosedAnimal)
  }

  const chooseShowingFoods = () => {
    const availableAnimals = [...config.animals]
    let correctAnimal = {}

    if (CorrectAnimalId) {
      correctAnimal = availableAnimals.find(a => a.id === CorrectAnimalId)
    }

    const selection = availableAnimals
      .filter(a => a.id !== correctAnimal?.id)
      .slice(0, Math.min(Max - 1, availableAnimals.length))

    if (correctAnimal) {
      selection.push(correctAnimal)
      setAnimal(correctAnimal)
    }

    const randomizedSelection = selection.sort(() => Math.random() - 0.5)

    setShowingFoods(randomizedSelection)

    return randomizedSelection
  }

  const build = () => {
    const animals = chooseShowingFoods()
    if (!CorrectAnimalId) AnimalSelection()
    if (EnableWelcome == true) giveWelcomeMessage()
  }

  useEffect(() => {
    build()
  }, [])

  const onFoodImageLayout = (event, id) => {
    const { x, y, width, height } = event.nativeEvent.layout
    setFoodLayouts(prevLayouts => [
      ...prevLayouts,
      { id, x, y, width: 70, height: 70 },
    ])
  }

  const onImageLayout = event => {
    const { x, y, width, height } = event.nativeEvent.layout
    setImageLayout({ x, y, width, height })
  }

  return (
    <Svg
      style={styles.gameContainerDraw}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      <View pointerEvents='none'>
        <View pointerEvents='none' style={styles.foodsContainer}>
          {showingFoods.map(current => (
            <View
              pointerEvents='none'
              key={current.id}
              onLayout={event => onFoodImageLayout(event, current.id)}
              style={styles.foodItem}
            >
              <Image source={current.foodImage} style={styles.animal} />
            </View>
          ))}
        </View>
        <View
          style={{ left: '70%', bottom: '50%' }}
          onLayout={event => onImageLayout(event)}
        >
          <Image source={animal.image} style={{ width: 110, height: 110 }} />
        </View>
      </View>
      {paths.map((path, index) => (
        <Path
          key={`path-${index}`}
          d={path}
          fill='transparent'
          strokeWidth={3}
          strokeLinejoin='round'
          strokeLinecap='round'
          stroke='cyan'
        />
      ))}
      <Path
        d={currentPathRef.current.join('')}
        fill='transparent'
        strokeWidth={3}
        strokeLinejoin='round'
        strokeLinecap='round'
        stroke='cyan'
      />
    </Svg>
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
//region ACT2G
const Act2G = ({ navigation }) => {
  const [index, setIndex] = useState(0)
  const [shakeKey, setShakeKey] = useState(0)
  const handleShakeRef = useRef(null)
  const [insigniesScore, setInsigniesScore] = useState([0, 0, 0])
  const [score, setScore] = useState(0)
  const [corrects, setCorrects] = useState(0)
  const [incorrects, setIncorrects] = useState(0)
  const [errorCount, setErrorCount] = useState(0)
  const [actualAnimalToFeedId, setActualAnimalToFeedId] = useState(0)
  const [isUpdating, setIsUpdating] = useState(false)
  const [startedAt, setStartedAt] = useState(new Date().toISOString())
  const { getActivity } = useActivity()
  const {
    title,
    description: rawDescription,
    numberOfAttempts,
    _id: _idActivity,
  } = getActivity(PHASES.generalization, 2)
  const { submitProgress } = useProgress()
  const description = Array.isArray(rawDescription)
    ? rawDescription[0]
    : rawDescription

  const handlePushKey = () => {
    setShakeKey(shakeKey + 1)
  }
  const handleFinalWin = () => {
    giveScore()
    const finalScore = insigniesScore[0] + insigniesScore[1] + 1
    const body = {
      _idActivity,
      approved: true,
      numberOfErrors: errorCount,
      startedAt,
      endedAt: new Date().toISOString(),
      score: finalScore,
    }
    console.warn(
      '🎉 Actividad generalización 2 completada. Enviando progreso:',
      body,
    )
    submitProgress(body)

    setIndex(prev => prev + 1) // avanza a CelebrationPage
  }

  const giveIncorrectMessage = async () => {
    const incorrectAssociations = [
      'Eso no es lo que buscas, intenta de nuevo.',
      '¡Ups! Parece que elegiste la opción equivocada.',
      'Esa no es la respuesta correcta, ¡inténtalo de nuevo!',
      '¡Casi! Pero esa no es la asociación correcta.',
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
    ]
    const randomChoosedMessage =
      congratulationMessages[getRandom(congratulationMessages.length)]
    await speak(randomChoosedMessage)
  }

  const giveScore = () => {
    if (index === 1) {
      // Completó Nivel 1 (partes index 0 y 1)
      setInsigniesScore(prev => {
        const newScore = [...prev]
        newScore[0] = 1 // amarilla = 1
        setScore(newScore[0] + newScore[1] + newScore[2])
        return newScore
      })
    }

    if (index === 3) {
      // Completó Nivel 2 (partes index 2 y 3)
      setInsigniesScore(prev => {
        const newScore = [...prev]
        newScore[1] = 1
        setScore(newScore[0] + newScore[1] + newScore[2])
        return newScore
      })
    }

    if (index === 5) {
      // Completó Nivel 3 (partes index 4 y 5)
      setInsigniesScore(prev => {
        const newScore = [...prev]
        newScore[2] = 1
        setScore(newScore[0] + newScore[1] + newScore[2])
        return newScore
      })
    }

    setCorrects(0)
    setIncorrects(0)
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
    setIncorrects(incorrects + 1)
    giveIncorrectMessage()
    setErrorCount(prev => {
      const newCount = prev + 1
      if (newCount >= numberOfAttempts) {
        const currentScore =
          insigniesScore[0] + insigniesScore[1] + insigniesScore[2]
        const body = {
          _idActivity,
          approved: false,
          numberOfErrors: newCount,
          startedAt,
          endedAt: new Date().toISOString(),
          score: currentScore,
        }
        console.warn(
          '❌ Intento fallido en generalización 2. Enviando progreso:',
          body,
        )
        submitProgress(body)
        handlePushKey()
        setTimeout(() => {
          if (handleShakeRef.current) {
            handleShake(handleShakeRef.current)
          }
        }, 100)
        return 0
      }
      return newCount
    })
  }

  const correct = () => {
    setCorrects(corrects + 1)
    giveCorrectMessage()
    if (index === 1 || index === 3) {
      giveScore()
    }
    setIndex(index + 1)
    handlePushKey()
  }

  const handleResponse = async (isAscerted, id) => {
    Speech.stop()
    if (!isAscerted) {
      incorrect()
      return
    }
    setIsUpdating(true)
    setActualAnimalToFeedId(id)
    correct()
    setIsUpdating(false)
  }

  const config = useMemo(
    () => ({
      animals: [
        {
          id: 1,
          image: require('../../../../assets/ActImg/cat2.png'),
          sound: require('../../../../assets/sounds/cat.m4a'),
          foodImage: require('../../../../assets/ActImg/cat-food.png'),
        },
        {
          id: 2,
          image: require('../../../../assets/ActImg//cow.png'),
          sound: require('../../../../assets/sounds/cow.m4a'),
          foodImage: require('../../../../assets/ActImg/cow-food.png'),
        },
        {
          id: 3,
          image: require('../../../../assets/ActImg/dog2.png'),
          sound: require('../../../../assets/sounds/dog.m4a'),
          foodImage: require('../../../../assets/ActImg/dog-food.png'),
        },
        {
          id: 4,
          image: require('../../../../assets/ActImg/duck.png'),
          sound: require('../../../../assets/sounds/pato.m4a'),
          foodImage: require('../../../../assets/ActImg/duck-food.png'),
        },
        {
          id: 5,
          image: require('../../../../assets/ActImg/goat.png'),
          sound: require('../../../../assets/sounds/oveja.m4a'),
          foodImage: require('../../../../assets/ActImg/goat-food.png'),
        },
        {
          id: 6,
          image: require('../../../../assets/ActImg/hen.png'),
          sound: require('../../../../assets/sounds/hen.m4a'),
          foodImage: require('../../../../assets/ActImg/hen-food.png'),
        },
        {
          id: 7,
          image: require('../../../../assets/ActImg/pig.png'),
          sound: require('../../../../assets/sounds/cerdo.m4a'),
          foodImage: require('../../../../assets/ActImg/pig-food.png'),
        },
        {
          id: 8,
          image: require('../../../../assets/ActImg/turkey.png'),
          sound: require('../../../../assets/sounds/pavo.m4a'),
          foodImage: require('../../../../assets/ActImg/turkey-food.png'),
        },
      ],
    }),
    [],
  )

  const levels = [
    <BuildGeneralizationSoundGame
      key={`sound-1-${shakeKey}`}
      config={config}
      Max={2}
      onSelect={handleResponse}
      EnableWelcome
    />,
    <BuildGeneralizationLineGame
      key={`line-1-${shakeKey}`}
      config={config}
      OnSelect={handleResponse}
      Max={3}
      EnableWelcome
      CorrectAnimalId={actualAnimalToFeedId}
    />,
    <BuildGeneralizationSoundGame
      key={`sound-2-${shakeKey}`}
      config={config}
      Max={4}
      onSelect={handleResponse}
    />,
    <BuildGeneralizationLineGame
      key={`line-2-${shakeKey}`}
      config={config}
      OnSelect={handleResponse}
      CorrectAnimalId={actualAnimalToFeedId}
      Max={4}
    />,
    <BuildGeneralizationSoundGame
      key={`sound-3-${shakeKey}`}
      config={config}
      Max={6}
      onSelect={handleResponse}
    />,
    <BuildGeneralizationLineGame
      key={`line-3-${shakeKey}`}
      config={config}
      OnSelect={handleFinalWin}
      Max={6}
      CorrectAnimalId={actualAnimalToFeedId}
    />,
    <CelebrationPage key={'celebration'} navigation={navigation} />,
  ]

  const estampillasImages = {
    amarillo: require('../../../../assets/estampillas/estampillaAmarilla.png'),
    azul: require('../../../../assets/estampillas/estampillaAzul.png'),
    morado: require('../../../../assets/estampillas/estampillaMorada.png'),
  }

  //region PANTALLA
  return (
    <ImageBackground
      source={require('../../../../assets/Actfondos/wallpaper5.png')}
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
          {!isUpdating && levels[index]}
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
              navigation.navigate(RP.generalization.three)
            }}
          >
            <View>
              <Text style={[styles.txtpuntaje]}>PUNTAJE</Text>
            </View>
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
    </ImageBackground>
  )
}

export default Act2G
