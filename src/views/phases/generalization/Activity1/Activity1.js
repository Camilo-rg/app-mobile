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
import { RP } from '../../../../utils/constants/routes.constants'
import styles from './components/styles'
import { ErrorIcon } from '../../../../components/ErrorIcon/ErrorIcon'
import { useActivity } from '../../../../hooks/useActivity'
import { useProgress } from '../../../../hooks/useProgress'
import { PHASES } from '../../../../utils/constants/phases.constants'

const wait = async time => {
  await new Promise(resolve => setTimeout(resolve, time))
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
//region Celebration
const CelebrationPage = ({ navigation }) => {
  useEffect(() => {
    const playCelebration = async () => {
      await speak('¡Felicidades, lo lograste!')
    }
    playCelebration()

    return () => {
      Speech.stop() // Limpiar audio al desmontar
    }
  }, [])
  return (
    <TouchableOpacity
      style={StyleSheet.absoluteFill}
      onPress={() => navigation.navigate(RP.generalization.two)}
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
const getRandom = range => {
  return Math.floor(Math.random() * range)
}
//region BuilDescription
const BuildAsociativeDescriptionGame = ({
  config,
  onSelect,
  enableWelcome = false,
  onQuestionChange,
}) => {
  const [isDisabled, setIsDisabled] = useState(false)
  const [object, setObject] = useState({ id: null, question: '', image: null })
  const [selectedImages, setSelectedImages] = useState([])
  const [feedbackImage, setFeedbackImage] = useState(null)
  const [isCorrectFeedback, setIsCorrectFeedback] = useState(false)
  const hasInitializedRef = useRef(false)

  const giveWelcome = async () => {
    await speak(
      '¡Bienvenido! Selecciona la imagen que responde a cada pregunta. ¡Buena suerte y diviértete!',
    )
  }

  const explainQuestion = async () => {
    await speak(object.question)
  }

  const initialSounds = async () => {
    enableWelcome && (await giveWelcome())
    await wait(500)
    await explainQuestion()
  }

  const chooseCorrect = () => {
    if (!Array.isArray(config.objects) || !config) return
    const randomIndex = getRandom(config.objects.length)
    const randomChoosedItem = config.objects[randomIndex]
    setObject(randomChoosedItem)
    onQuestionChange?.(randomChoosedItem.question)
  }

  const handlePickImage = id => {
    console.log('Imagen tocada:', id)
    Speech.stop()
    if (isDisabled || selectedImages.includes(id)) {
      return
    }
    setIsDisabled(true)

    if (id !== object.id) {
      setFeedbackImage(id)
      setIsCorrectFeedback(false)
      setTimeout(() => {
        setFeedbackImage(null)
      }, 1000)

      onSelect(false)
      setIsDisabled(false)
      return
    }
    setFeedbackImage(id)
    setIsCorrectFeedback(true)
    setSelectedImages([...selectedImages, id])
    setTimeout(() => {
      setFeedbackImage(null)
    }, 1000)
    onSelect(true, id)
    setTimeout(() => setIsDisabled(false), 1000)
  }

  const build = async () => {
    chooseCorrect()
    await initialSounds()
    setIsDisabled(false)
  }

  useEffect(() => {
    Speech.stop()
    if (hasInitializedRef.current) return
    hasInitializedRef.current = true

    console.log('Ejecutando build.....')
    build()
    return () => {
      setSelectedImages([])
      hasInitializedRef.current = false
    }
  }, [config])

  const getImageStyle = imageId => {
    const baseStyle = styles.imageOption
    if (feedbackImage === imageId) {
      if (isCorrectFeedback) {
        return [baseStyle, styles.borderCorrect] // Verde
      } else {
        return [baseStyle, styles.borderIncorrect] // Rojo
      }
    }
    if (selectedImages.includes(imageId)) {
      return [baseStyle, styles.disabledImage]
    }
    return baseStyle
  }

  return (
    <View style={styles.questionContainer}>
      <View
        style={{
          width: '80%',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text style={styles.question}>{object.question}</Text>
      </View>
      <View style={styles.imageContainer}>
        {config &&
          Array.isArray(config.objects) &&
          config.objects.map((current, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => handlePickImage(current.id)}
            >
              <Image source={current.image} style={getImageStyle(current.id)} />
            </TouchableOpacity>
          ))}
      </View>
    </View>
  )
}
//region BuilAsociative
const BuildAsociativeImagesGame = ({
  config,
  onWin,
  onSelect,
  onIncorrect,
  onQuestionChange,
}) => {
  const [leftImages, setLeftImages] = useState([])
  const [rigthImages, setRightImages] = useState([])
  const [correctAsociation, setCorrectAsociation] = useState({})
  const [correctAsociationImage, setCorrectAsociationImage] = useState()
  const [selectedImages, setSelectedImages] = useState([])
  const [correctImages, setCorrectImages] = useState([])
  const [incorrectImage, setIncorrectImage] = useState(null)
  const hasInitializedRef = useRef(false)

  const getImagesArrayAndSort = () => {
    const newImagesArray = config.asociations
      .map(c => c.images.map(image => ({ id: c.id, image })))
      .flat()
      .sort(() => Math.random() - 0.5)

    const midle = Math.floor(newImagesArray.length / 2)

    setLeftImages(newImagesArray.slice(0, midle))
    setRightImages(newImagesArray.slice(midle, newImagesArray.length))
  }

  const chooseCorrectAsociation = () => {
    const imagesRepertory = [leftImages, rigthImages]
    const randomChoosedIndex = getRandom(imagesRepertory.length)
    const choosedAsociation = config.asociations[randomChoosedIndex]
    const choosedRepresentativeImage = choosedAsociation.placeImage
    setCorrectAsociationImage(choosedRepresentativeImage)
    setCorrectAsociation(choosedAsociation)
  }

  const giveIndication = async () => {
    const texto =
      'Muy bien, has llegado a la ultima ronda, ahora Selecciona todas las imágenes que estén conectadas con la mostrada al centro'
    onQuestionChange?.(texto)
    Speech.stop()
    await speak(texto)
  }

  const build = () => {
    getImagesArrayAndSort()
    chooseCorrectAsociation()
    giveIndication()
  }

  useEffect(() => {
    Speech.stop()
    if (hasInitializedRef.current) return
    hasInitializedRef.current = true
    console.log('Ejecutando build..ASOCIATIVE')
    build()
    return () => {
      Speech.stop()
      setLeftImages([])
      setRightImages([])
      setSelectedImages([])
      setCorrectAsociation({})
      setCorrectAsociationImage(null)
      hasInitializedRef.current = false
    }
  }, [config])

  const handlePickImage = (id, index) => {
    Speech.stop()
    if (Array.isArray(selectedImages) && selectedImages.includes(index)) return
    if (correctAsociation.id !== id) {
      setIncorrectImage(index)
      setTimeout(() => {
        setIncorrectImage(null)
      }, 800)
      onIncorrect()
      return
    }
    const isLastCorrect =
      selectedImages.length + 1 === correctAsociation.images.length
    setCorrectImages(prev => [...prev, index])
    setSelectedImages(prev => [...prev, index])

    if (isLastCorrect) {
      setTimeout(() => {
        onWin(true, id)
      }, 0)
    } else {
      onSelect()
    }
  }

  const getImageStyle = (imageIndex, isSmall = true) => {
    const baseStyle = isSmall ? styles.smallImageOption : styles.imageOption

    // Borde verde si es correcta
    if (correctImages.includes(imageIndex)) {
      return [baseStyle, styles.borderCorrect]
    }

    // Borde rojo si es incorrecta (temporal)
    if (incorrectImage === imageIndex) {
      return [baseStyle, styles.borderIncorrect]
    }

    // Opacidad si ya fue seleccionada
    if (Array.isArray(selectedImages) && selectedImages.includes(imageIndex)) {
      return [baseStyle, styles.disabledImage]
    }

    return baseStyle
  }

  return (
    <View style={styles.questionContainer}>
      <View
        style={{
          width: '80%',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text style={styles.question}>
          Selecciona todas las imagenes que esten conectadas con la mostrada al
          centro
        </Text>
        <Image source={correctAsociationImage} style={styles.imageOption} />
      </View>
      <View
        style={{
          flexDirection: 'row',
          width: '100%',
          justifyContent: 'space-between',
        }}
      >
        <View style={styles.smallImageContainer}>
          {leftImages.map((current, index) => (
            <TouchableOpacity
              onPress={() => handlePickImage(current.id, `left-${index}`)}
              key={`left-${index}`}
            >
              <Image source={current.image} style={getImageStyle(`left-${index}`)} />
            </TouchableOpacity>
          ))}
        </View>
        <View style={styles.smallImageContainer}>
          {rigthImages.map((current, index) => (
            <TouchableOpacity
              onPress={() => handlePickImage(current.id, `right-${index}`)}
              key={`right-${index}`}
            >
              <Image
                source={current.image}
                style={getImageStyle(`right-${index}`)}
              />
            </TouchableOpacity>
          ))}
        </View>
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
//region ACTN
const Act1G = ({ navigation }) => {
  const [index, setIndex] = useState(0)
  const [pushKey, setPushKey] = useState(0)
  const [errorCount, setErrorCount] = useState(0)
  const [currentQuestion, setCurrentQuestion] = useState('')
  const handleShakeRef = useRef(null)
  const [insigniesScore, setInsigniesScore] = useState([0, 0, 0])
  const insigniesScoreRef = useRef([0, 0, 0])
  const [corrects, setCorrects] = useState(0)
  const [incorrects, setIncorrects] = useState(0)
  const [startedAt, setStartedAt] = useState(new Date().toISOString())
  const { getActivity } = useActivity()
  const {
    title,
    description: rawDescription,
    numberOfAttempts,
    _id: _idActivity,
  } = getActivity(PHASES.generalization, 1)
  const { submitProgress } = useProgress()
  const description = Array.isArray(rawDescription)
    ? rawDescription[0]
    : rawDescription

  const handlePushKey = () => {
    setPushKey(pushKey + 1)
  }

  const handleFinalWin = () => {
    giveScore(2)
    const score = insigniesScoreRef.current[0] + insigniesScoreRef.current[1] + 1
    const body = {
      _idActivity,
      approved: true,
      numberOfErrors: incorrects,
      startedAt,
      endedAt: new Date().toISOString(),
      score,
    }
    console.warn(
      '🎉 Actividad generalización 1 completada. Enviando progreso:',
      body,
    )
    submitProgress(body)
    setIndex(prev => prev + 1)
  }

  const indexRef = useRef(0)

  // ⭐ Sincronizar refs con el estado
  useEffect(() => {
    indexRef.current = index
  }, [index])

  useEffect(() => {
    insigniesScoreRef.current = insigniesScore
  }, [insigniesScore])

  const giveIncorrectMessage = async () => {
    const incorrectAssociations = [
      'Eso no es lo que buscas, intenta de nuevo.',
      '¡Ups! Parece que elegiste la opción equivocada.',
      'Esa no es la respuesta correcta, ¡inténtalo de nuevo!',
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
    ]
    const randomChoosedMessage =
      congratulationMessages[getRandom(congratulationMessages.length)]
    await speak(randomChoosedMessage)
  }

  const giveScore = partIndex => {
    console.log(`Parte${partIndex + 1} completada. otorga estampilla`)
    setInsigniesScore(prev => {
      const newScore = [...prev]
      newScore[partIndex] = 1
      return newScore
    })
  }

  const incorrect = () => {
    console.log('Respuesta incorrecta registrada.')
    setIncorrects(incorrects + 1)
    console.log('Incorrecto seleccionado, errores:', incorrects + 1)
    giveIncorrectMessage()
    setErrorCount(prev => {
      const newCount = prev + 1
      if (newCount >= numberOfAttempts) {
        const score =
          insigniesScoreRef.current[0] +
          insigniesScoreRef.current[1] +
          insigniesScoreRef.current[2]
        console.log('Se alcanzó el límite de errores. Reiniciando...')
        const body = {
          _idActivity,
          approved: false,
          numberOfErrors: newCount,
          startedAt,
          endedAt: new Date().toISOString(),
          score,
        }
        console.warn(
          '❌ Intento fallido en generalización 1. Enviando progreso:',
          body,
        )
        submitProgress(body)
        setInsigniesScore([0, 0, 0])
        setIndex(0)
        setPushKey(pushKey + 1)
        setCorrects(0)
        setIncorrects(0)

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
    console.log('Respuesta correcta, avanzando al siguiente nivel...', index + 1)
    giveScore(indexRef.current)
    setCorrects(0)
    setIncorrects(0)
    giveCorrectMessage()
    setTimeout(() => setIndex(prev => prev + 1), 100)
    handlePushKey()
  }

  const handleResponse = (isAscerted, id) => {
    console.log('Resultado de selección:', isAscerted, 'ID: ', id)
    if (!isAscerted) {
      incorrect()
      return
    }
    correct()
  }
  useEffect(() => {
    return () => {
      setIndex(0) // Resetear al primer nivel
      setPushKey(0)
      setErrorCount(0)
      setInsigniesScore([0, 0, 0]) // Reiniciar insignias
      setCorrects(0)
      setIncorrects(0)
    }
  }, [])

  const config = useMemo(
    () => [
      {
        levelTitle: 'Medio de transporte correcto',
        objects: [
          {
            id: 1,
            image: require('../../../../assets/ActImg/bus.png'),
            question:
              'Seleccione el medio de transporte que se usa comúnmente para viajar en una ciudad',
          },
          {
            id: 2,
            image: require('../../../../assets/ActImg/ambulance.png'),
            question:
              'Seleccione el medio de transporte con el que iría al hospital',
          },
          {
            id: 3,
            image: require('../../../../assets/ActImg/boat.png'),
            question:
              'Seleccione el medio de transporte que se utiliza para navegar en el agua',
          },
        ],
      },
      {
        levelTitle: 'Seleccione a la persona con la profesion que se describe',
        objects: [
          {
            id: 1,
            image: require('../../../../assets/ActImg/doctor.png'),
            question:
              'Ayuda a las personas cuando están enfermas, duerme poco y es muy amable',
          },
          {
            id: 2,
            image: require('../../../../assets/ActImg/teacher.png'),
            question:
              'Ayuda a las personas a aprender, tiene paciencia y es muy sabio',
          },
          {
            id: 3,
            image: require('../../../../assets/ActImg/boat-captain.png'),
            question: 'Dirige un barco, tiene mucha experiencia y es responsable',
          },
        ],
      },
    ],
    [],
  )

  const asociationsConfig = useMemo(
    () => ({
      asociations: [
        {
          id: 1,
          images: [
            require('../../../../assets/ActImg/ambulance.png'),
            require('../../../../assets/ActImg/doctor.png'),
          ],
          placeImage: require('../../../../assets/ActImg/hospital.png'),
        },
        {
          id: 2,
          images: [
            require('../../../../assets/ActImg/bus.png'),
            require('../../../../assets/ActImg/teacher.png'),
          ],
          placeImage: require('../../../../assets/ActImg/school.png'),
        },
        {
          id: 3,
          images: [
            require('../../../../assets/ActImg/boat.png'),
            require('../../../../assets/ActImg/boat-captain.png'),
          ],
          placeImage: require('../../../../assets/ActImg/boat-place.png'),
        },
      ],
    }),
    [],
  )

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

  const levels = [
    <BuildAsociativeDescriptionGame
      key={`level-1-${pushKey}`}
      config={config[0]}
      onSelect={handleResponse}
      enableWelcome={pushKey == 0}
      onQuestionChange={setCurrentQuestion}
    />,
    <BuildAsociativeDescriptionGame
      key={`level-2-${pushKey}`}
      config={config[1]}
      onSelect={handleResponse}
      onQuestionChange={setCurrentQuestion}
    />,
    <BuildAsociativeImagesGame
      key={`level-3-${pushKey}`}
      config={asociationsConfig}
      onSelect={giveCorrectMessage}
      onWin={handleFinalWin}
      onIncorrect={incorrect}
      onQuestionChange={setCurrentQuestion}
    />,
    <CelebrationPage key={`level-4`} navigation={navigation} />,
  ]

  const estampillasImages = {
    amarillo: require('../../../../assets/estampillas/estampillaAmarilla.png'),
    azul: require('../../../../assets/estampillas/estampillaAzul.png'),
    morado: require('../../../../assets/estampillas/estampillaMorada.png'),
  }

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
        <Animatable.View
          ref={handleShakeRef}
          key={pushKey}
          animation='fadeIn'
          duration={500}
          style={styles.contenedorActividad}
        >
          {levels[index]}
          {index < levels.length - 1 && (
            <TouchableOpacity
              style={styles.bocinaImg}
              onPress={() => {
                Speech.stop()
                speak(currentQuestion)
              }}
            >
              <Animatable.Image
                {...animaciones.bocina}
                style={styles.bocinaImg}
                source={require('../../../../assets/bocina2.png')}
              />
            </TouchableOpacity>
          )}
        </Animatable.View>
        <BlurView intensity={200} style={styles.blurPuntaje}>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate(RP.generalization.two)
            }}
          >
            <View>
              <Text style={[styles.txtpuntaje]}>PUNTAJE</Text>
            </View>
          </TouchableOpacity>
          <View style={styles.viewScore}>
            <Text style={{ fontSize: 40 }}>
              {insigniesScore[0] + insigniesScore[1] + insigniesScore[2]}
            </Text>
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

export default Act1G
