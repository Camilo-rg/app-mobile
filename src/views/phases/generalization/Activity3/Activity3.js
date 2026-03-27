import { useState, useEffect, useRef } from 'react'
import {
  View,
  StyleSheet,
  Image,
  Text,
  ImageBackground,
  TouchableOpacity,
} from 'react-native'

import * as Animatable from 'react-native-animatable'
import * as Speech from 'expo-speech'
import LottieView from 'lottie-react-native'
import { RP } from '../../../../utils/constants/routes.constants'
import styles from './components/style'
import { ErrorIcon } from '../../../../components/ErrorIcon/ErrorIcon'
import { useActivity } from '../../../../hooks/useActivity'
import { useProgress } from '../../../../hooks/useProgress'
import { PHASES } from '../../../../utils/constants/phases.constants'
import { number } from 'yup'

const animaciones = {
  rotar: {
    animation: 'rotate',
    duration: 3000,
    easing: 'linear',
    iterationCount: 'infinite',
  },
  pulso: {
    animation: 'pulse',
    duration: 1000,
    easing: 'ease-in-out',
    iterationCount: 'infinite',
  },
}

const Act3G = ({ navigation }) => {
  const [containerLayout, setContainerLayout] = useState(null)
  const [currentInstruction, setCurrentInstruction] = useState(null)
  const [correctJar, setCorrectJar] = useState(null)
  const [isWaitingForSelection, setIsWaitingForSelection] = useState(false)
  const [usedInstructions, setUsedInstructions] = useState([])
  const [hiddenJars, setHiddenJars] = useState([])
  const [correctSelections, setCorrectSelections] = useState(0)
  const [earnedStamps, setEarnedStamps] = useState({
    amarillo: 0,
    azul: 0,
    morado: 0,
  })
  const [totalScore, setTotalScore] = useState(0)
  const [showCelebration, setShowCelebration] = useState(false)
  const [showArrow, setShowArrow] = useState(true)
  const [errorCount, setErrorCount] = useState(0)
  const [shakeJar, setShakeJar] = useState(null)
  const lottieRef = useRef(null)
  const isMounted = useRef(true)
  const [startedAt, setStartedAt] = useState(new Date().toISOString())
  const { getActivity } = useActivity()
  const {
    title,
    numberOfAttempts,
    _id: _idActivity,
  } = getActivity(PHASES.generalization, 3)
  const { submitProgress } = useProgress()

  const resetGame = () => {
    console.log('🔄 Reseteando juego...')

    setErrorCount(0)
    setCorrectSelections(0)
    setUsedInstructions([])
    setHiddenJars([])

    setEarnedStamps({
      amarillo: 0,
      azul: 0,
      morado: 0,
    })
    setTotalScore(0)

    setCurrentInstruction(null)
    setCorrectJar(null)
    setIsWaitingForSelection(false)

    setShowArrow(true)

    console.log('✅ Juego reseteado completamente')
  }

  const mensaje = message => {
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

  useEffect(() => {
    mensaje('Toca la bocina y seleciona el tarro correspondiente')
    return () => {
      Speech.stop()
      isMounted.current = false
      if (lottieRef.current) {
        lottieRef.current.pause()
      }
      console.log('🧹 Activity3 limpiada correctamente')
    }
  }, [])

  const handleLayout = event => {
    const { x, y, width, height } = event.nativeEvent.layout
    setContainerLayout({ x, y, width, height })
  }

  const CelebrationPage = ({ navigation }) => {
    const lottieRef = useRef(null) // ✅ NUEVO: referencia

    useEffect(() => {
      return () => {
        // ✅ Pausar animación al desmontar
        if (lottieRef.current) {
          lottieRef.current.pause()
        }
      }
    }, [])

    return (
      <TouchableOpacity
        style={StyleSheet.absoluteFill}
        onPress={() => {
          Speech.stop()
          navigation.navigate(RP.generalization.four)
        }}
      >
        <View style={styles.celebrationContainer}>
          <LottieView
            ref={lottieRef}
            source={require('../../../../components/Celebration.json')}
            autoPlay
            loop={false}
            style={styles.celebrationAnimation}
          />

          <Text style={styles.congratsText}>¡Felicidades!</Text>
          <Text style={styles.subText}>¡Lo lograste!</Text>
        </View>
      </TouchableOpacity>
    )
  }

  const estampillasImages = {
    amarillo: require('../../../../assets/estampillas/estampillaAmarilla.png'),
    azul: require('../../../../assets/estampillas/estampillaAzul.png'),
    morado: require('../../../../assets/estampillas/estampillaMorada.png'),
  }

  const tarros = {
    Tcafe: require('../../../../assets/ActImg/TarroCafe.png'),
    Tfresa: require('../../../../assets/ActImg/TarroFresa.png'),
    Tpinia: require('../../../../assets/ActImg/TarroPinia.png'),
    Tsal: require('../../../../assets/ActImg/TarroSal.png'),
    Tpepi: require('../../../../assets/ActImg/TarroPepinillos.png'),
  }

  const instruccion = {
    uno: 'Es un tarro con pepas de cafe',
    dos: 'Es un tarro con fresas',
    tres: 'Es un tarro con piña',
    cuatro: 'Es un tarro con sal',
    cinco: 'Es un tarro con pepinillos',
  }

  const instructionToJar = {
    uno: 'Tcafe',
    dos: 'Tfresa',
    tres: 'Tpinia',
    cuatro: 'Tsal',
    cinco: 'Tpepi',
  }

  const checkAndAwardStamps = newCorrectSelections => {
    let newStamps = { ...earnedStamps }
    let newTotalScore = totalScore
    let shouldPlayAudio = false
    let audioMessage = ''

    // Estampilla amarilla: 1-2 tarros
    if (
      newCorrectSelections >= 1 &&
      newCorrectSelections <= 2 &&
      earnedStamps.amarillo === 0
    ) {
      newStamps.amarillo = 1
      newTotalScore += 1
      shouldPlayAudio = true
      mensaje('¡Has ganado la estampilla amarilla!')
    }
    // Estampilla azul: 3-4 tarros
    if (
      newCorrectSelections >= 3 &&
      newCorrectSelections <= 4 &&
      earnedStamps.azul === 0
    ) {
      newStamps.azul = 1
      newTotalScore += 1
      shouldPlayAudio = true
      mensaje('¡Has ganado la estampilla azul!')
    }
    // Estampilla morada: 5 tarros (todos)
    if (newCorrectSelections === 5 && earnedStamps.morado === 0) {
      newStamps.morado = 1
      newTotalScore += 1
      shouldPlayAudio = true
      audioMessage =
        '¡Has ganado la estampilla morada! ¡Encontraste todos los tarros, Felicidades!'
      const body = {
        _idActivity,
        approved: true,
        numberOfErrors: errorCount,
        startedAt,
        endedAt: new Date().toISOString(),
        score: newTotalScore, // ← usa newTotalScore, no totalScore (async setState)
      }
      console.warn(
        '🎉 Actividad generalización 3 completada. Enviando progreso:',
        body,
      )
      submitProgress(body)
    }
    setEarnedStamps(newStamps)
    setTotalScore(newTotalScore)
    if (shouldPlayAudio) {
      setTimeout(() => {
        mensaje(audioMessage)
      }, 300)
    }
    if (newCorrectSelections === 5 && earnedStamps.morado === 0) {
      setTimeout(() => {
        setShowCelebration(true)
      }, 4500) // ✅ 4.5 segundos (300ms inicial + 4200ms de audio)
    }
  }

  //manejar el toque de la bocina
  const handleBocinaTap = async () => {
    if (isWaitingForSelection) return // Evitar múltiples toques mientras espera selección

    Speech.stop()
    if (showArrow) {
      setShowArrow(false)
    }
    // Obtener instrucciones disponibles (no usadas)
    const instructionKeys = Object.keys(instruccion)
    const availableInstructions = instructionKeys.filter(
      key => !usedInstructions.includes(key),
    )

    // Si no hay instrucciones disponibles, mostrar mensaje
    if (availableInstructions.length === 0) {
      mensaje('¡Has completado todas las instrucciones!')
      return
    }

    // Obtener una instrucción aleatoria de las disponibles
    const randomKey =
      availableInstructions[Math.floor(Math.random() * availableInstructions.length)]
    const selectedInstruction = instruccion[randomKey]
    const correspondingJar = instructionToJar[randomKey]

    setCurrentInstruction(selectedInstruction)
    setCorrectJar(correspondingJar)
    setIsWaitingForSelection(true)

    // Reproducir la instrucción
    try {
      await mensaje(selectedInstruction)
    } catch (error) {
      console.error('Error al reproducir instrucción:', error)
    }
  }

  //manejar la selección de un tarro
  const handleJarSelection = jarType => {
    if (!isWaitingForSelection) return // Solo permitir selección después de escuchar instrucción

    if (jarType === correctJar) {
      // Respuesta correcta
      console.log('¡Correcto!')
      mensaje('¡Muy bien!')

      // Marcar la instrucción como usada
      const instructionKey = Object.keys(instructionToJar).find(
        key => instructionToJar[key] === correctJar,
      )
      setUsedInstructions(prev => [...prev, instructionKey])

      // Ocultar el tarro seleccionado
      setHiddenJars(prev => [...prev, jarType])

      const newCorrectSelections = correctSelections + 1
      setCorrectSelections(newCorrectSelections)

      setTimeout(() => {
        checkAndAwardStamps(newCorrectSelections)
      }, 1000)
      setCurrentInstruction(null)
      setCorrectJar(null)
      setIsWaitingForSelection(false)
    } else {
      // Respuesta incorrecta
      console.log('Incorrecto, intenta de nuevo')
      const newErrorCount = errorCount + 1
      setErrorCount(newErrorCount)
      if (newErrorCount >= numberOfAttempts) {
        const body = {
          _idActivity,
          approved: false,
          numberOfErrors: newErrorCount,
          startedAt,
          endedAt: new Date().toISOString(),
          score: totalScore,
        }
        console.warn(
          '❌ Intento fallido en generalización 3. Enviando progreso:',
          body,
        )
        submitProgress(body)
        mensaje('Vamos a intentarlo otra vez')
        setTimeout(() => {
          Speech.stop()
          resetGame()
          setTimeout(() => {
            mensaje('Toca la bocina y seleciona el tarro')
          }, 500)
        }, 2000)
      } else {
        mensaje('Intenta de nuevo')
      }
    }

    // Resetear para la próxima ronda
    setCurrentInstruction(null)
    setCorrectJar(null)
    setIsWaitingForSelection(false)
  }

  //region PANTALLA
  return (
    <ImageBackground
      source={require('../../../../assets/Actfondos/wallpaper3.png')}
      style={styles.container}
    >
      <View style={styles.header}>
        <Text style={styles.instructions1}>{title}</Text>
      </View>
      <View style={styles.innerContainer}>
        <View style={styles.contenedorActividad}>
          <ImageBackground
            source={require('../../../../assets/ActImg/Cocina.png')}
            style={styles.fondoEscena}
            onLayout={handleLayout}
          >
            {containerLayout && (
              <>
                <Animatable.View
                  {...animaciones.pulso}
                  style={[
                    {
                      position: 'absolute',
                      top: containerLayout.height * 0.02,
                      right: containerLayout.width * 0.01,
                      width: containerLayout.width * 0.17,
                      height: containerLayout.height * 0.17,
                      zIndex: 10,
                    },
                  ]}
                >
                  <TouchableOpacity onPress={handleBocinaTap}>
                    <Text style={styles.arrowIndicator}>🔊</Text>
                  </TouchableOpacity>
                </Animatable.View>
                {showArrow && (
                  <Animatable.View
                    animation='bounce'
                    iterationCount='infinite'
                    duration={1500}
                    style={[
                      {
                        position: 'absolute',
                        top: containerLayout.height * 0.18, // Debajo de la bocina
                        right: containerLayout.width * 0.02, // Centrada con la bocina
                        width: containerLayout.width * 0.15,
                        height: containerLayout.height * 0.2,
                      },
                    ]}
                  >
                    <Text style={styles.arrowIndicator}>🔺</Text>
                  </Animatable.View>
                )}
                {!hiddenJars.includes('Tcafe') && (
                  <TouchableOpacity
                    onPress={() => handleJarSelection('Tcafe')}
                    style={[
                      {
                        position: 'absolute',
                        bottom: containerLayout.height * 0.3,
                        right: containerLayout.width * 0.08,
                        width: containerLayout.width * 0.18,
                        height: containerLayout.height * 0.25,
                      },
                    ]}
                  >
                    <Image source={tarros.Tcafe} style={[styles.tarroimg]} />
                  </TouchableOpacity>
                )}

                {!hiddenJars.includes('Tfresa') && (
                  <TouchableOpacity
                    onPress={() => handleJarSelection('Tfresa')}
                    style={[
                      {
                        position: 'absolute',
                        top: containerLayout.height * 0.32,
                        left: containerLayout.width * 0.12,
                        width: containerLayout.width * 0.18,
                        height: containerLayout.height * 0.25,
                      },
                    ]}
                  >
                    <Image source={tarros.Tfresa} style={[styles.tarroimg]} />
                  </TouchableOpacity>
                )}

                {!hiddenJars.includes('Tpepi') && (
                  <TouchableOpacity
                    onPress={() => handleJarSelection('Tpepi')}
                    style={[
                      {
                        position: 'absolute',
                        top: containerLayout.height * 0.7,
                        left: containerLayout.width * 0.1,
                        width: containerLayout.width * 0.18,
                        height: containerLayout.height * 0.25,
                      },
                    ]}
                  >
                    <Image source={tarros.Tpepi} style={[styles.tarroimg]} />
                  </TouchableOpacity>
                )}

                {!hiddenJars.includes('Tpinia') && (
                  <TouchableOpacity
                    onPress={() => handleJarSelection('Tpinia')}
                    style={[
                      {
                        position: 'absolute',
                        bottom: containerLayout.height * 0.3,
                        right: containerLayout.width * 0.31,
                        width: containerLayout.width * 0.18,
                        height: containerLayout.height * 0.23,
                      },
                    ]}
                  >
                    <Image source={tarros.Tpinia} style={[styles.tarroimg]} />
                  </TouchableOpacity>
                )}

                {!hiddenJars.includes('Tsal') && (
                  <TouchableOpacity
                    onPress={() => handleJarSelection('Tsal')}
                    style={[
                      {
                        position: 'absolute',
                        top: containerLayout.height * 0.3,
                        left: containerLayout.width * 0.35,
                        width: containerLayout.width * 0.18,
                        height: containerLayout.height * 0.22,
                      },
                    ]}
                  >
                    <Image source={tarros.Tsal} style={[styles.tarroimg]} />
                  </TouchableOpacity>
                )}
              </>
            )}
          </ImageBackground>
        </View>
        <View style={styles.blurPuntaje}>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate(RP.generalization.four)
            }}
          >
            <View>
              <Text style={[styles.txtpuntaje]}>PUNTAJE</Text>
            </View>
          </TouchableOpacity>
          <View style={styles.viewScore}>
            <Text style={{ fontSize: 40 }}>{totalScore}</Text>
          </View>
          {['amarillo', 'azul', 'morado'].map(color => (
            <View key={color} style={{ flexDirection: 'row' }}>
              <View>
                <Animatable.Image
                  {...(earnedStamps[color] > 0 ? animaciones.rotar : {})}
                  style={[
                    styles.estampillas,
                    { opacity: earnedStamps[color] > 0 ? 1 : 0.3 },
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
                <Text style={styles.txtPuntajeInterno}>{earnedStamps[color]}</Text>
              </View>
            </View>
          ))}
          <ErrorIcon
            style={styles.errorIcon}
            textStyle={styles.errorText}
            errorText={`${errorCount}/${numberOfAttempts}`}
          />
        </View>
      </View>
      {currentInstruction && (
        <View style={styles.instructionDisplay}>
          <Text style={styles.instructionText}>{currentInstruction}</Text>
        </View>
      )}
      {showCelebration && (
        <View style={styles.celeOver}>
          <CelebrationPage navigation={navigation} />
        </View>
      )}
    </ImageBackground>
  )
}

export default Act3G
