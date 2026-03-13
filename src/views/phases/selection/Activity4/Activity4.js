import { useEffect, useState } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Alert,
  StyleSheet,
  ImageBackground,
} from 'react-native'
import * as Speech from 'expo-speech'
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons'
import { BlurView } from 'expo-blur'
import * as Animatable from 'react-native-animatable'
import LottieView from 'lottie-react-native'
import congratulationAnimation from '../../../../../src/components/Celebration.json'
import { RP } from '../../../../utils/constants/routes.constants'
import styles from './components/styles'
import { ErrorIcon } from '../../../../components/ErrorIcon/ErrorIcon'
import { useActivity } from '../../../../hooks/useActivity'
import { useProgress } from '../../../../hooks/useProgress'
import { PHASES } from '../../../../utils/constants/phases.constants'

const animaciones = {
  animation: 'rotate',
  duration: 3000,
  easing: 'linear',
  iterationCount: 'infinite',
}

const Act4S = ({ navigation }) => {
  const [selectedEnunciado, setSelectedEnunciado] = useState(null)
  const [correctSelections, setCorrectSelections] = useState({})
  const [errorCount, setErrorCount] = useState(0)
  const [incorrectMember, setIncorrectMember] = useState(null)
  const [showCongratulations, setShowCongratulations] = useState(false)
  const [estampillaAmarilla, setEstampillaAmarilla] = useState(0)
  const [estampillaAzul, setEstampillaAzul] = useState(0)
  const [estampillaMorada, setEstampillaMorada] = useState(0)
  const [score, setScore] = useState(0)
  const [startedAt, setStartedAt] = useState(new Date().toISOString())
  const { getActivity } = useActivity()
  const {
    title,
    description,
    numberOfAttempts,
    _id: _idActivity,
  } = getActivity(PHASES.selection, 4)
  const { loading, submitProgress, data } = useProgress()

  useEffect(() => {
    Speech.speak('Te presento a la familia de juanita', {
      language: 'es-ES',
      voice: 'es-es-x-ana#female_2-local',
      rate: 1.5,
      pitch: 1,
      volume: 1,
    })
  }, [])

  const enunciados = [
    { id: 'padre', text: 'Selecciona al Papá' },
    { id: 'madre', text: 'Selecciona a la Mamá' },
    { id: 'bebeJuan', text: 'Selecciona al Bebé Juan' },
    { id: 'primoSergio', text: 'Selecciona al Primo Sergio' },
    { id: 'juanita', text: 'Selecciona a Juanita' },
  ]

  const familyMembers = [
    {
      id: 'padre',
      name: 'Papá',
      style: {
        position: 'absolute',
        left: 100,
        top: 2,
        width: 60,
        height: 30,
      },
    },
    {
      id: 'madre',
      name: 'Mamá',
      style: {
        position: 'absolute',
        left: 15,
        top: 20,
        width: 60,
        height: 30,
      },
    },
    {
      id: 'abueloJuan',
      name: 'Abuelo Juan',
      style: {
        position: 'absolute',
        left: 140,
        top: 110,
        width: 80,
        height: 50,
      },
    },
    {
      id: 'tiaAura',
      name: 'Tía Aura',
      style: {
        position: 'absolute',
        left: 230,
        top: 10,
        width: 80,
        height: 30,
      },
    },
    {
      id: 'tioAlex',
      name: 'Tio Alex',
      style: {
        position: 'absolute',
        left: 320,
        top: 0,
        width: 80,
        height: 30,
      },
    },
    {
      id: 'hermano',
      name: 'Hermano',
      style: {
        position: 'absolute',
        left: 10,
        top: 210,
        width: 80,
        height: 30,
      },
    },
    {
      id: 'bebeJuan',
      name: 'Bebe Juan',
      style: {
        position: 'absolute',
        left: 310,
        top: 130,
        width: 50,
        height: 50,
      },
    },
    {
      id: 'juanita',
      name: 'Juanita',
      style: {
        position: 'absolute',
        left: 90,
        top: 250,
        width: 70,
        height: 30,
      },
    },
    {
      id: 'abuelaSara',
      name: 'Abuela Sara',
      style: {
        position: 'absolute',
        left: 185,
        top: 190,
        width: 80,
        height: 50,
      },
    },
    {
      id: 'primaCecilia',
      name: 'Prima Cecilia',
      style: {
        position: 'absolute',
        left: 260,
        top: 280,
        width: 60,
        height: 50,
      },
    },
    {
      id: 'primoSergio',
      name: 'Primo Sergio',
      style: {
        position: 'absolute',
        left: 360,
        top: 180,
        width: 80,
        height: 50,
      },
    },
  ]

  const handleSpeakCommand = enunciado => {
    setSelectedEnunciado(enunciado.id)
    Speech.speak(enunciado.text, {
      language: 'es-ES',
      rate: 1.0,
      pitch: 1,
    })
  }

  const handleSelectMember = member => {
    if (correctSelections[member.id]) {
      return
    }

    if (selectedEnunciado === member.id) {
      const newCorrectSelections = { ...correctSelections, [member.id]: true }
      setCorrectSelections(newCorrectSelections)
      setSelectedEnunciado(null)
      setIncorrectMember(null)

      const totalCorrect = Object.keys(correctSelections).length
      console.log('totalcorre: ', totalCorrect)

      if (totalCorrect === 0 && estampillaAmarilla === 0) {
        setEstampillaAmarilla(1)
        setScore(prev => prev + 1)
      }
      if (totalCorrect === 2 && estampillaAzul === 0) {
        setEstampillaAzul(1)
        setScore(prev => prev + 1)
      }
      if (totalCorrect === 4 && estampillaMorada === 0) {
        setEstampillaMorada(1)
        setScore(prev => {
          const newScore = prev + 1
          const body = {
            _idActivity,
            approved: true,
            numberOfErrors: errorCount,
            startedAt,
            endedAt: new Date().toISOString(),
            score: newScore,
          }
          console.warn('🎉 Juego completado. Enviando progreso:', body)
          submitProgress(body)

          return newScore
        })
        setShowCongratulations(true)
      }
    } else {
      setErrorCount(prev => {
        const newErrorCount = prev + 1
        if (newErrorCount >= numberOfAttempts) {
          const body = {
            _idActivity,
            approved: false,
            numberOfErrors: newErrorCount,
            startedAt,
            endedAt: new Date().toISOString(),
            score,
          }
          console.warn('❌ Fallaste. Enviando datos:', body)
          submitProgress(body)
          Alert.alert('Nivel Reiniciado', 'Has alcanzado el límite de errores.')
          setCorrectSelections({})
          setSelectedEnunciado(null)
          setIncorrectMember(null)
          setEstampillaAmarilla(0)
          setEstampillaAzul(0)
          setEstampillaMorada(0)
          setScore(0)
          setStartedAt(new Date().toISOString())
          return 0
        }
        return newErrorCount
      })
      setIncorrectMember(member.id)
    }
  }

  //region PANTALLA
  return (
    <ImageBackground
      source={require('../../../../assets/Actfondos/wallpaper7.png')}
      style={styles.container}
    >
      <View style={{ marginLeft: 40, alignSelf: 'flex-start' }}>
        <Text style={styles.title}>{title}</Text>
      </View>
      <View style={styles.innerContainer}>
        <View style={styles.activityContainer}>
          <View style={styles.familyContainer}>
            <Image
              source={require('../../../../assets/ActImg/family.png')}
              style={styles.familyImage}
            />
            {familyMembers.map(member => (
              <TouchableOpacity
                key={member.id}
                style={[
                  styles.familyMemberOverlay,
                  member.style,
                  correctSelections[member.id] ? styles.correctSelection : null,
                  incorrectMember === member.id ? styles.incorrectSelection : null,
                ]}
                onPress={() => handleSelectMember(member)}
              >
                <Text style={styles.memberLabel}>{member.name}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.enunciadosContainer}>
            {enunciados.map(enunciado => (
              <View key={enunciado.id} style={styles.enunciadoRow}>
                <TouchableOpacity
                  style={[
                    styles.enunciadoButton,
                    selectedEnunciado === enunciado.id
                      ? styles.selectedEnunciado
                      : null,
                    correctSelections[enunciado.id] ? styles.correctSelection : null,
                  ]}
                  onPress={() => handleSpeakCommand(enunciado)}
                >
                  <Text style={styles.enunciadoText}>{enunciado.text}</Text>
                </TouchableOpacity>
                <MaterialDesignIcons
                  name='volume-high'
                  size={24}
                  color='#37A7D3'
                  style={styles.bocinaIcon}
                />
              </View>
            ))}
          </View>
          {showCongratulations && (
            <BlurView intensity={180} style={StyleSheet.absoluteFill}>
              <TouchableOpacity
                style={StyleSheet.absoluteFill}
                onPress={() => navigation.navigate(RP.selection.five)}
              >
                <Animatable.View
                  animation='zoomIn'
                  duration={1500}
                  style={styles.congratulationsContainer}
                >
                  <LottieView
                    source={congratulationAnimation}
                    autoPlay
                    loop
                    style={styles.lottieAnimation}
                  />
                  <Animatable.Text
                    animation='pulse'
                    iterationCount='infinite'
                    style={styles.congratulationsText}
                  >
                    🎉 ¡FELICITACIONES, LO LOGRASTE! 🎉
                  </Animatable.Text>
                </Animatable.View>
              </TouchableOpacity>
            </BlurView>
          )}
        </View>
        <BlurView intensity={200} style={styles.blurPuntaje}>
          <View>
            <TouchableOpacity
              onPress={() => {
                navigation.navigate(RP.selection.five)
              }}
            >
              <Text style={styles.txtpuntaje}>PUNTAJE</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.viewScore}>
            <Text style={{ fontSize: 40 }}>{score}</Text>
          </View>
          <View style={{ flexDirection: 'row', marginTop: 5 }}>
            <View>
              <Animatable.Image
                {...(estampillaAmarilla > 0 ? animaciones : {})}
                style={[
                  styles.estampillas,
                  { opacity: estampillaAmarilla > 0 ? 1 : 0.3 },
                ]}
                source={require('../../../../assets/estampillas/estampillaAmarilla.png')}
              />
            </View>
            <View style={{ alignSelf: 'flex-end', flexDirection: 'row' }}>
              <Text style={styles.txtPuntajeInterno}> x </Text>
              <Text style={styles.txtPuntajeInterno}>{estampillaAmarilla}</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row' }}>
            <View>
              <Animatable.Image
                {...(estampillaAzul > 0 ? animaciones : {})}
                style={[
                  styles.estampillas,
                  { opacity: estampillaAzul > 0 ? 1 : 0.3 },
                ]}
                source={require('../../../../assets/estampillas/estampillaAzul.png')}
              />
            </View>
            <View style={{ alignSelf: 'flex-end', flexDirection: 'row' }}>
              <Text style={styles.txtPuntajeInterno}> x </Text>
              <Text style={styles.txtPuntajeInterno}>{estampillaAzul}</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row' }}>
            <View>
              <Animatable.Image
                {...(estampillaMorada > 0 ? animaciones : {})}
                style={[
                  styles.estampillas,
                  { opacity: estampillaMorada > 0 ? 1 : 0.3 },
                ]}
                source={require('../../../../assets/estampillas/estampillaMorada.png')}
              />
            </View>
            <View style={{ alignSelf: 'flex-end', flexDirection: 'row' }}>
              <Text style={styles.txtPuntajeInterno}> x </Text>
              <Text style={styles.txtPuntajeInterno}>{estampillaMorada}</Text>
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
export default Act4S
