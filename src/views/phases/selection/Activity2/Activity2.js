import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  StyleSheet,
  Text,
  View,
  Image,
  ImageBackground,
  TouchableOpacity,
} from 'react-native'
import { BlurView } from 'expo-blur'
import * as Animatable from 'react-native-animatable'
import { Audio } from 'expo-av'
import * as Speech from 'expo-speech'
import LottieView from 'lottie-react-native'
import { RP } from '../../../../utils/constants/routes.constants'
import styles from './components/styles'
import { ErrorIcon } from '../../../../components/ErrorIcon/ErrorIcon'
import { useActivity } from '../../../../hooks/useActivity'
import { useProgress } from '../../../../hooks/useProgress'
import { PHASES } from '../../../../utils/constants/phases.constants'
import { Asset } from 'expo-asset'
import { SOUNDS_INFO } from '../../../../assets/sounds'

const IMAGES_INFO = [
  { id: 1, image: require('../../../../assets/ActImg/elephant.png') },
  { id: 2, image: require('../../../../assets/ActImg/tiger.png') },
  { id: 3, image: require('../../../../assets/ActImg/taxi.png') },
  { id: 4, image: require('../../../../assets/ActImg/truck.png') },
  { id: 5, image: require('../../../../assets/ActImg/dog.png') },
  { id: 6, image: require('../../../../assets/ActImg/cat.png') },
  { id: 7, image: require('../../../../assets/ActImg/bird.png') },
]

/* const SOUNDS_INFO = [
  { id: 1, sound: require('../../../../assets/sounds/elephant.m4a') },
  { id: 2, sound: require('../../../../assets/sounds/tiger.m4a') },
  { id: 3, sound: require('../../../../assets/sounds/car.m4a') },
  { id: 4, sound: require('../../../../assets/sounds/truck.m4a') },
  { id: 5, sound: require('../../../../assets/sounds/dog.m4a') },
  { id: 6, sound: require('../../../../assets/sounds/cat.m4a') },
  { id: 7, sound: require('../../../../assets/sounds/bird.m4a') },
] */

const BuildSelectionGame = ({ config, levelInfo, giveWelcomeEnable = true }) => {
  const [sound, setSound] = useState(null)
  const [selectedImage, setSelectedImage] = useState(null)
  const [isDisabled, setIsDisabled] = useState(true)
  const [images, setImages] = useState([])
  const [correctId, setCorrectId] = useState(0)
  const correctIdRef = useRef(0)
  const isMountedRef = useRef(true)
  const timeoutRef = useRef(null)
  const soundRef = useRef(null)
  const isInitializingRef = useRef(false)

  const instru1 = 'Escucha con cuidado y seleciona la imagen que corresponde'

  useEffect(() => {
    correctIdRef.current = correctId
  }, [correctId])

  useEffect(() => {
    isMountedRef.current = true

    Audio.setAudioModeAsync({
      allowsRecordingIOS: false,
      playsInSilentModeIOS: true,
      shouldDuckAndroid: true,
      playThroughEarpieceAndroid: false,
      staysActiveInBackground: false,
    })
      .then(() => {
        console.log('✅ Audio session configurada')
      })
      .catch(e => console.error('Error configurando audio:', e))

    return () => {
      isMountedRef.current = false
      isInitializingRef.current = false
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      soundRef.current?.unloadAsync().catch(() => {})
      Speech.stop()
    }
  }, [])

  useEffect(() => {
    console.log('🟡 Sound effect ejecutado, sound:', sound ? 'existe' : 'null')
    soundRef.current = sound
    return () => {
      if (sound) {
        console.log('🟠 Limpiando sound anterior')
        sound.unloadAsync().catch(error => {
          console.error('Error al limpiar sound anterior:', error)
        })
      }
    }
  }, [sound])

  const giveWelcome = useCallback(() => {
    return new Promise((resolve, reject) => {
      if (!isMountedRef.current) {
        reject(new Error('Compo unmounted'))
        return
      }

      // Seguridad: Resolver la promesa si onDone no se dispara en 6 segundos
      const fallbackTimeout = setTimeout(() => {
        console.log('⚠️ Fallback de bienvenida activado (onDone no disparó)')
        resolve()
      }, 6000)

      console.log('🎤 Reproduciendo mensaje de bienvenida')
      Speech.speak(instru1, {
        language: 'es-ES',
        pitch: 1.0,
        rate: 1.0,
        onDone: () => {
          clearTimeout(fallbackTimeout)
          if (isMountedRef.current) {
            console.log('✅ Bienvenida completada')
            resolve()
          }
        },
        onError: error => {
          clearTimeout(fallbackTimeout)
          reject(error)
        },
      })
    })
  }, [])

  const playSound = useCallback(async () => {
    if (!isMountedRef.current) return
    try {
      if (soundRef.current) {
        await soundRef.current.unloadAsync()
        if (!isMountedRef.current) return
        soundRef.current = null
        setSound(null)
      }

      if (!Array.isArray(config.sounds)) {
        console.error('config.sounds no es un array válido')
        return
      }

      const soundObj = SOUNDS_INFO.find(s => s.id === correctIdRef.current)
      if (!soundObj?.sound) {
        console.error('❌ Sound not found para ID:', correctIdRef.current)
        return
      }
      console.log('🔊 Intentando cargar sonido ID:', correctIdRef.current)
      console.log('🔊 Módulo require:', soundObj.sound)
      const asset = Asset.fromModule(soundObj.sound)
      await asset.downloadAsync()

      console.log('📁 asset.localUri:', asset.localUri)
      console.log('🌐 asset.uri:', asset.uri)
      console.log('✅ URI final usado:', asset.localUri ?? asset.uri)

      if (!isMountedRef.current) return

      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: asset.localUri ?? asset.uri },
        { shouldPlay: true },
        async status => {
          if (status.isLoaded) {
            if (status.isPlaying) {
              console.log('▶️ Reproduciendo:', asset.uri)
            }
            if (status.didJustFinish) {
              console.log('⏹️ Terminó:', asset.uri)
              await newSound.unloadAsync().catch(() => {})
              if (isMountedRef.current) soundRef.current = null
            }
          }
          if (status.error) {
            console.error('❌ Error en status del sonido:', status.error)
          }
        },
      )

      if (!isMountedRef.current) {
        await newSound.unloadAsync()
        return
      }

      soundRef.current = newSound
      setSound(newSound)
    } catch (error) {
      console.error('❌ Error en playSound ID:', correctIdRef.current)
      console.error('❌ Detalle:', error?.message ?? error)
      if (isMountedRef.current) setIsDisabled(false)
    }
  }, [])

  const initialSounds = useCallback(async () => {
    if (isInitializingRef.current) return
    isInitializingRef.current = true
    try {
      if (giveWelcomeEnable) {
        await giveWelcome()
        if (!isMountedRef.current) return
      }
      await new Promise((resolve, reject) => {
        timeoutRef.current = setTimeout(
          () => {
            isMountedRef.current ? resolve() : reject(new Error('unmounted'))
          },
          giveWelcomeEnable ? 2000 : 4000,
        )
      })
      if (!isMountedRef.current) return
      await playSound()
      if (isMountedRef.current) setIsDisabled(false)
    } catch (error) {
      console.error('❌ Error en initialSounds:', error)
      if (isMountedRef.current) setIsDisabled(false)
    } finally {
      isInitializingRef.current = false
    }
  }, [giveWelcomeEnable, giveWelcome, playSound])

  useEffect(() => {
    if (correctId === 0) return

    console.log('🎵 Ejecutando initialSounds para CorrectID', correctId)
    initialSounds()
  }, [correctId, initialSounds])

  //Funcion para seleccionar las imagenes

  const handleImageSelection = (selectedImage, correctId) => {
    if (isDisabled) return

    setIsDisabled(true)
    setTimeout(() => {
      if (isMountedRef.current) {
        setIsDisabled(false)
      }
    }, 1000)

    if (!selectedImage || selectedImage.id !== correctId) {
      setSelectedImage(null)
      config.onSelect(selectedImage, correctId)
    } else {
      setSelectedImage(selectedImage)
      config.onSelect(selectedImage, correctId)
    }
  }

  /*Funcion principal para la construccion del juego, esta funcion toma aleatoriamente imagenes del
  array de images pasado en config, tomando un id aleatorio para asignar la imagen y sonido con esa ID
  como el objeto correcto*/

  const build = () => {
    const randomSelection = []
    const availableImages = [...config.imagesInfo]

    for (let i = 0; i < levelInfo; i++) {
      if (availableImages.length === 0) break

      const randomIndex = Math.floor(Math.random() * availableImages.length)
      const randomImageSelection = availableImages[randomIndex]

      randomSelection.push(randomImageSelection)
      availableImages.splice(randomIndex, 1)
    }

    setImages(randomSelection)

    const finalImage =
      randomSelection[Math.floor(Math.random() * randomSelection.length)]
    setCorrectId(finalImage.id)
  }

  useEffect(() => {
    build()
  }, [levelInfo])
  //region WALLPAPER
  return (
    <ImageBackground
      source={require('../../../../assets/Actfondos/wallpaper4.png')}
      style={styles.gameBackground}
      imageStyle={{ resizeMode: 'cover' }}
    >
      <Text style={styles.txtInstru}>{instru1}</Text>
      <TouchableOpacity onPress={() => !isDisabled && playSound()}>
        <Animatable.Image
          source={require('../../../../assets/bocina.png')}
          style={styles.soundIcon}
          {...animaciones.bocina}
        />
      </TouchableOpacity>
      <View style={styles.imageContainer}>
        {images.map(imageInfo => (
          <TouchableOpacity
            key={imageInfo.id}
            onPress={() => handleImageSelection(imageInfo, correctId)}
            disabled={isDisabled}
            style={{
              width: images.length <= 3 ? '33%' : '25%',
              alignItems: 'center',
            }}
          >
            <Image
              source={imageInfo.image}
              style={[
                styles.imageOption,
                selectedImage && imageInfo.id === correctId && styles.imageSelected,
              ]}
            />
          </TouchableOpacity>
        ))}
      </View>
    </ImageBackground>
  )
}

/*Funcion principal donde se definen los datos y el bucle del componente de construccion de juego*/
//region ACT2S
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

const Act2S = ({ navigation }) => {
  const [score, setScore] = useState(0)
  const [index, setIndex] = useState(0)
  const [insigniesScore, setInsigniesScore] = useState([0, 0, 0])
  const [errorCount, setErrorCount] = useState(0)
  const [isBegin, setIsBegin] = useState(true)
  const handleShakeRef = useRef(null)
  const [shakeKey, setShakeKey] = useState(0)
  const [startedAt, setStartedAt] = useState(new Date().toISOString())
  const handleImageSelectionRef = useRef(null)
  const { getActivity } = useActivity()
  const {
    title,
    numberOfAttempts,
    _id: _idActivity,
  } = getActivity(PHASES.selection, 2)
  const { submitProgress } = useProgress()

  const giveIncorrectMessage = () => {
    return new Promise((resolve, reject) => {
      const incorrectMessages = [
        'Oops, esa no es la imagen correcta, ¡Inténtalo de nuevo!',
        'No es la correcta, ¡vuelve a intentarlo!',
        '¡Casi! Pero esa no es la imagen correcta. Intenta otra vez.',
      ]
      const message =
        incorrectMessages[Math.floor(Math.random() * incorrectMessages.length)]
      Speech.speak(message, {
        language: 'es-ES',
        pitch: 1.0,
        rate: 1.0,
        onDone: () => resolve(),
        onError: error => reject(error),
      })
    })
  }

  const config = useMemo(
    () => ({
      imagesInfo: IMAGES_INFO,
      sounds: SOUNDS_INFO,
      onSelect: (...args) => handleImageSelectionRef.current?.(...args),
    }),
    [],
  )
  const giveCorrectMessage = () => {
    return new Promise((resolve, reject) => {
      const correctMessages = [
        'Muy bien, pasemos a la siguiente prueba.',
        'Has acertado. Ahora vamos a la siguiente.',
        '¡Correcto! Sigamos con otra prueba.',
      ]
      const message =
        correctMessages[Math.floor(Math.random() * correctMessages.length)]
      Speech.speak(message, {
        language: 'es-ES',
        pitch: 1.0,
        rate: 1.0,
        onDone: () => resolve(),
        onError: error => reject(error),
      })
    })
  }

  useEffect(() => {
    const newScore = insigniesScore.reduce((sum, count) => sum + count, 0)
    setScore(newScore)
  }, [insigniesScore])

  const incorrect = () => {
    giveIncorrectMessage()

    setErrorCount(prevErrorCount => {
      const newErrorCount = prevErrorCount + 1

      if (newErrorCount >= numberOfAttempts) {
        const currentScore = insigniesScore.reduce((sum, count) => sum + count, 0)
        const body = {
          _idActivity,
          approved: false,
          numberOfErrors: newErrorCount,
          startedAt,
          endedAt: new Date().toISOString(),
          score: currentScore,
        }
        console.warn(`❌ Fallaste en nivel ${index + 1}. Enviando datos:`, body)
        submitProgress(body)
        setIndex(prevIndex => {
          const newIndex = prevIndex > 0 ? prevIndex - 1 : 0
          if (newIndex === 0 && prevIndex > 0) {
            setStartedAt(new Date().toISOString())
            console.warn('🔄 Reiniciando timestamp - vuelta al nivel 1')
          }

          console.log(
            `${numberOfAttempts} errores alcanzados, retrocede de nivel ${
              prevIndex + 1
            } al nivel ${newIndex + 1}`,
          )

          setInsigniesScore(() => {
            const newScores = [0, 0, 0]
            if (newIndex > 0) newScores[0] = 1
            if (newIndex >= 2) newScores[1] = 1
            if (newIndex >= 4) newScores[2] = 1
            return newScores
          })
          return newIndex
        })

        setIsBegin(false)
        setShakeKey(prevKey => prevKey + 1)
        setTimeout(() => {
          if (handleShakeRef.current) {
            handleShake(handleShakeRef.current)
          }
        }, 100)
        return 0
      }
      return newErrorCount
    })
  }

  const correct = () => {
    giveCorrectMessage()

    if (index === 0) {
      setInsigniesScore(prevState => {
        const newScores = [...prevState]
        newScores[0] = 1
        return newScores
      })
    } else if (index === 2) {
      setInsigniesScore(prevState => {
        const newScores = [...prevState]
        newScores[1] = 1
        return newScores
      })
    } else if (index === 4) {
      setInsigniesScore(prevState => {
        const newScores = [...prevState]
        newScores[2] = 1
        return newScores
      })
    }

    setIndex(prevIndex => {
      const newIndex = prevIndex + 1
      console.log('Nivel actualizado:', newIndex)
      if (newIndex >= levels.length) {
        congratulations()
      }
      return newIndex
    })
  }

  const handleImageSelection = useCallback(
    (selectedImage, correctId) => {
      stopTalking()
      if (selectedImage.id !== correctId) {
        incorrect()
        return
      }
      correct()
    },
    [incorrect, correct],
  )
  handleImageSelectionRef.current = handleImageSelection

  const estampillasImages = {
    amarillo: require('../../../../assets/estampillas/estampillaAmarilla.png'),
    azul: require('../../../../assets/estampillas/estampillaAzul.png'),
    morado: require('../../../../assets/estampillas/estampillaMorada.png'),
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

  const congratulations = () => {
    const finalScore = 3

    const body = {
      _idActivity,
      approved: true,
      numberOfErrors: errorCount,
      startedAt,
      endedAt: new Date().toISOString(),
      score: finalScore,
    }
    console.warn('🎉 Juego completado. Enviando progreso:', body)
    submitProgress(body)
    return new Promise((resolve, reject) => {
      const message = 'Felicidades, has completado la Etapa con éxito!'
      Speech.speak(message, {
        language: 'es-ES',
        pitch: 1.0,
        rate: 1.0,
        onDone: () => resolve(),
        onError: error => reject(error),
      })
    })
  }

  const stopTalking = () => {
    Speech.stop()
  }

  const levels = [3, 3, 4, 4, 6]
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
        <View style={styles.contenedorActividad}>
          <Animatable.View
            ref={handleShakeRef}
            key={shakeKey}
            animation='fadeIn'
            duration={500}
          >
            {index <= 4 ? (
              <BuildSelectionGame
                key={index}
                config={config}
                levelInfo={levels[index]}
                giveWelcomeEnable={isBegin && index == 0}
              />
            ) : (
              <View style={[StyleSheet.absoluteFill, { justifyContent: 'center' }]}>
                <TouchableOpacity
                  style={StyleSheet.absoluteFill}
                  onPress={() => navigation.navigate(RP.selection.three)}
                >
                  <View style={StyleSheet.absoluteFill}>
                    <LottieView
                      source={require('../../../../../src/components/Celebration.json')}
                      autoPlay
                      loop
                      style={styles.lottie}
                    />
                    <Text style={styles.floatingText1}>¡Felicidades!</Text>
                    <Text style={styles.floatingText2}>Lo lograste!</Text>
                  </View>
                </TouchableOpacity>
              </View>
            )}
          </Animatable.View>
        </View>
        <BlurView intensity={200} style={styles.blurPuntaje}>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate(RP.selection.three)
            }}
          >
            <Text style={styles.txtpuntaje}>PUNTAJE</Text>
          </TouchableOpacity>
          <View style={styles.viewScore}>
            <Text style={{ fontSize: 40 }}>{score}</Text>
          </View>
          {['amarillo', 'azul', 'morado'].map((color, index) => (
            <View key={color} style={{ flexDirection: 'row' }}>
              <View>
                <Animatable.Image
                  {...(insigniesScore[index] > 0 ? animaciones.rotar : {})}
                  style={[
                    styles.estampillas,
                    { opacity: insigniesScore[index] > 0 ? 1 : 0.3 },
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
                <Text style={styles.txtPuntajeInterno}>{insigniesScore[index]}</Text>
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

export default Act2S
