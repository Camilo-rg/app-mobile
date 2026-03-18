import { useState, useEffect, useRef } from 'react'
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Alert,
  StyleSheet,
  ImageBackground,
  Animated,
  Easing,
} from 'react-native'
import * as Speech from 'expo-speech'
import { BlurView } from 'expo-blur'
import LottieView from 'lottie-react-native'
import * as Animatable from 'react-native-animatable'
import styles from './components/styles'
import { RP } from '../../../../utils/constants/routes.constants'
import { ErrorIcon } from '../../../../components/ErrorIcon/ErrorIcon'
import { useProgress } from '../../../../hooks/useProgress'
import { useActivity } from '../../../../hooks/useActivity'
import { PHASES } from '../../../../utils/constants/phases.constants'
import { useSpeech } from '../../../../hooks/useSpeech'

const bear = require('../../../../assets/ActImg/bear.png')
const sueter = require('../../../../assets/ActImg/sueter.png')
const lapiz = require('../../../../assets/ActImg/lapiz.png')
const bus = require('../../../../assets/ActImg/vehiculo4.png')
const pelota = require('../../../../assets/ActImg/balonFootbal.png')
const cow = require('../../../../assets/ActImg/vaca.png')
const manguera = require('../../../../assets/ActImg/hose.png')
const telefono = require('../../../../assets/ActImg/phone.png')
const buso = require('../../../../assets/ActImg/papa_obj1.png')
const sofa = require('../../../../assets/ActImg/Act1-Silla.png')
const fresas = require('../../../../assets/ActImg/Act2-Fresa.png')
const casa = require('../../../../assets/ActImg/lugar1.png')
const purina = require('../../../../assets/ActImg/purina.png')
const auto = require('../../../../assets/ActImg/vehiculo3.png')
const dog = require('../../../../assets/ActImg//doghungry.png')
const girlcold = require('../../../../assets/ActImg//girlcold.png')
const kid = require('../../../../assets/ActImg//kid.png')
const familia = require('../../../../assets/ActImg//familia2.png')
const fondo = require('../../../../assets/Actfondos/wallpaper3.png')
const instru1 = 'Decide el objeto correcto para cada situación.'

const InteractiveImage = ({ level, textData, onSpeakText, isSpeaking }) => {
  return (
    <View style={styles.imageContainer}>
      <Image source={textData[level][0].image} style={styles.image} />
      <View style={styles.textWithIconContainer}>
        <Text style={styles.textData}>{textData[level][0].text}</Text>
        <TouchableOpacity
          style={[styles.soundButton, isSpeaking && { opacity: 0.4 }]}
          onPress={() => onSpeakText(textData[level][0].text)}
          disabled={isSpeaking}
        >
          <Animatable.Text {...animaciones.bocina} style={styles.soundIcon}>
            🔊
          </Animatable.Text>
        </TouchableOpacity>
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

const Act1S = ({ navigation }) => {
  const [level, setLevel] = useState(1)
  const [errors, setErrors] = useState(0)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [incorrectSelection, setIncorrectSelection] = useState(null)
  const [correctSelection, setCorrectSelection] = useState(null)
  const [showCelebration, setShowCelebration] = useState(false)
  const fadeAnim = useRef(new Animated.Value(0)).current
  const translateYAnim = useRef(new Animated.Value(100)).current
  const [completedLevels, setCompletedLevels] = useState({
    1: false,
    2: false,
    3: false,
    4: false,
  })
  const [yellowStampScore, setYellowStampScore] = useState(0)
  const [blueStampScore, setBlueStampScore] = useState(0)
  const [purpleStampScore, setPurpleStampScore] = useState(0)
  const [startedAt, setStartedAt] = useState(new Date().toISOString())
  const { getActivity } = useActivity()
  const {
    title,
    numberOfAttempts,
    _id: _idActivity,
  } = getActivity(PHASES.selection, 1)
  const { submitProgress } = useProgress()
  const { speak } = useSpeech(null)

  const totalScore = yellowStampScore + blueStampScore + purpleStampScore

  useEffect(() => {
    if (showCelebration) {
      fadeAnim.setValue(0)
      translateYAnim.setValue(100)
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.ease),
        }),
        Animated.timing(translateYAnim, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
          easing: Easing.out(Easing.ease),
        }),
      ]).start(() => {
        // Fase 2: rebote tipo gelatina
        Animated.sequence([
          Animated.spring(translateYAnim, {
            toValue: -10, // Sube un poco más
            speed: 8,
            bounciness: 20,
            useNativeDriver: true,
          }),
          Animated.spring(translateYAnim, {
            toValue: 5, // Baja un poco debajo del centro
            speed: 6,
            bounciness: 15,
            useNativeDriver: true,
          }),
          Animated.spring(translateYAnim, {
            toValue: 0, // Se estabiliza exactamente en el centro
            speed: 5,
            bounciness: 5,
            useNativeDriver: true,
          }),
        ]).start()
      })
    }
  }, [showCelebration])

  useEffect(() => {
    Speech.speak(instru1, {
      language: 'es-ES',
      rate: 1.0,
      pitch: 1.0,
      onDone: () => speak(textData[1][0].text),
    })
    return () => Speech.stop()
  }, [])

  const textData = {
    1: [{ text: 'La niña tiene frio', image: girlcold }],
    2: [{ text: 'El perro tiene hambre', image: dog }],
    3: [{ text: 'El niño quiere jugar', image: kid }],
    4: [{ text: 'La familia quiere dar un paseo', image: familia }],
  }

  const levelsData = {
    1: [
      { name: 'Suéter', correct: true, image: sueter },
      { name: 'Oso de juguete', correct: false, image: bear },
    ],
    2: [
      { name: 'Purina', correct: true, image: purina },
      { name: 'Lápiz', correct: false, image: lapiz },
      { name: 'Casa', correct: false, image: casa },
    ],
    3: [
      { name: 'Bus escolar', correct: false, image: bus },
      { name: 'Fresas', correct: false, image: fresas },
      { name: 'Pelota', correct: true, image: pelota },
      { name: 'Vaca', correct: false, image: cow },
    ],
    4: [
      { name: 'Manguera', correct: false, image: manguera },
      { name: 'Teléfono', correct: false, image: telefono },
      { name: 'Buzo', correct: false, image: buso },
      { name: 'Sofá', correct: false, image: sofa },
      { name: 'Auto', correct: true, image: auto },
    ],
  }

  const speakWithLock = text => {
    if (isSpeaking) return
    setIsSpeaking(true)
    Speech.speak(text, {
      language: 'es-ES',
      rate: 1.0,
      pitch: 1.0,
      onDone: () => setIsSpeaking(false),
      onStopped: () => setIsSpeaking(false), // por si se interrumpe
      onError: () => setIsSpeaking(false), // por si falla
    })
  }

  const handleSelection = (isCorrect, index) => {
    if (isCorrect) {
      setCorrectSelection(index)
      setIncorrectSelection(null)

      if (!completedLevels[level]) {
        // Marcar el nivel como completado
        setCompletedLevels(prev => ({ ...prev, [level]: true }))

        // Otorgar estampilla según el nivel
        if (level === 2) {
          setYellowStampScore(prev => prev + 1)
        } else if (level === 3) {
          setBlueStampScore(prev => prev + 1)
        } else if (level === 4) {
          setPurpleStampScore(prev => prev + 1)
        }
      }

      if (level < 4) {
        setTimeout(() => {
          setCorrectSelection(null)
          setErrors(0)
          setLevel(level + 1)
          setIncorrectSelection(null)
          if (textData[level + 1]) {
            speak(textData[level + 1][0].text)
          }
        }, 300)
      } else {
        const finalScore = yellowStampScore + blueStampScore + (purpleStampScore + 1)
        const body = {
          _idActivity,
          approved: true,
          numberOfErrors: errors,
          startedAt,
          endedAt: new Date().toISOString(),
          score: finalScore,
        }
        console.warn('🎉 Juego completado. Enviando progreso:', body)
        setShowCelebration(true) // Muestra la celebración al pasar el último nivel
      }
    } else {
      const newErrors = errors + 1
      setErrors(newErrors)
      setIncorrectSelection(index)
      setCorrectSelection(null)
      if (newErrors >= numberOfAttempts) {
        const body = {
          _idActivity,
          approved: false,
          numberOfErrors: newErrors,
          startedAt,
          endedAt: new Date().toISOString(),
          score: totalScore,
        }
        console.warn(`❌ Fallaste en nivel ${level}. Enviando datos:`, body)
        submitProgress(body)
        setErrors(0)
        setLevel(level > 1 ? level - 1 : 1)
        setIncorrectSelection(null)
        setCorrectSelection(null)
        Alert.alert('Intenta de nuevo!', 'Vuelve al nivel anterior.')
        if (level - 1 >= 1 && textData[level - 1]) {
          speak(textData[level - 1][0].text)
        }
      }
    }
  }

  //region PANTALLA
  return (
    <ImageBackground source={fondo} style={styles.container}>
      <View style={{ marginLeft: 40, alignSelf: 'flex-start' }}>
        <Text style={styles.instructions1}>{title}</Text>
      </View>
      <View style={styles.innerContainer}>
        <View style={styles.activityContainer}>
          <Text style={styles.header}>
            Decide y escoge el objeto que consideres correcto.
          </Text>
          <InteractiveImage
            level={level}
            textData={textData}
            onSpeakText={speakWithLock}
            isSpeaking={isSpeaking}
          />
          <View style={styles.optionsContainer}>
            {levelsData[level].map((option, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.option,
                  incorrectSelection === index && styles.incorrectOption,
                  correctSelection === index && styles.correctOption,
                ]}
                onPress={() => handleSelection(option.correct, index)}
              >
                {option.image ? (
                  <Image source={option.image} style={styles.optionImage} />
                ) : (
                  <Text>{option.name}</Text>
                )}
              </TouchableOpacity>
            ))}
          </View>

          {showCelebration && (
            <View style={StyleSheet.absoluteFill}>
              <TouchableOpacity
                style={StyleSheet.absoluteFill}
                onPress={() => navigation.navigate(RP.selection.two)}
              >
                <BlurView intensity={180} style={StyleSheet.absoluteFill}>
                  <LottieView
                    source={require('../../../../../src/components/Celebration.json')}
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
                    ¡Felicidades Lograste !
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
                navigation.navigate(RP.selection.two)
              }}
            >
              <Text style={styles.txtpuntaje}>PUNTAJE</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.viewScore}>
            <Text style={{ fontSize: 40 }}>{totalScore}</Text>
          </View>
          <View style={{ flexDirection: 'row' }}>
            <View>
              <Animatable.Image
                {...(yellowStampScore > 0 ? animaciones.rotar : {})}
                style={[
                  styles.estampillas,
                  { opacity: yellowStampScore > 0 ? 1 : 0.3 },
                ]}
                source={require('../../../../assets/estampillas/estampillaAmarilla.png')}
              />
            </View>
            <View style={{ alignSelf: 'flex-end', flexDirection: 'row' }}>
              <Text style={styles.txtPuntajeInterno}> x </Text>
              <Text style={styles.txtPuntajeInterno}>{yellowStampScore}</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row' }}>
            <View>
              <Animatable.Image
                {...(blueStampScore > 0 ? animaciones.rotar : {})}
                style={[
                  styles.estampillas,
                  { opacity: blueStampScore > 0 ? 1 : 0.3 },
                ]}
                source={require('../../../../assets/estampillas/estampillaAzul.png')}
              />
            </View>
            <View style={{ alignSelf: 'flex-end', flexDirection: 'row' }}>
              <Text style={styles.txtPuntajeInterno}> x </Text>
              <Text style={styles.txtPuntajeInterno}>{blueStampScore}</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row' }}>
            <View>
              <Animatable.Image
                {...(purpleStampScore > 0 ? animaciones.rotar : {})}
                style={[
                  styles.estampillas,
                  { opacity: purpleStampScore > 0 ? 1 : 0.3 },
                ]}
                source={require('../../../../assets/estampillas/estampillaMorada.png')}
              />
            </View>
            <View style={{ alignSelf: 'flex-end', flexDirection: 'row' }}>
              <Text style={styles.txtPuntajeInterno}> x </Text>
              <Text style={styles.txtPuntajeInterno}>{purpleStampScore}</Text>
            </View>
          </View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              flex: 1,
            }}
          >
            <ErrorIcon
              style={styles.errorIcon}
              textStyle={styles.errorText}
              errorText={`${errors}/${numberOfAttempts}`}
            />
          </View>
        </BlurView>
      </View>
    </ImageBackground>
  )
}

export default Act1S
