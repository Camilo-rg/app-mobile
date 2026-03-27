import { useState, useEffect, useCallback, useRef } from 'react'
import {
  View,
  Image,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
} from 'react-native'
import { BlurView } from 'expo-blur'
import * as Animatable from 'react-native-animatable'
import LottieView from 'lottie-react-native'
import * as Speech from 'expo-speech'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import styles from './components/styles'
import { imagenes, celebracion, animaciones } from './components/assets'
import Parte1 from './components/Parte1'
import Parte2 from './components/Parte2'
import Parte3 from './components/Parte3'
import { RP } from '../../../../utils/constants/routes.constants'
import { ErrorIcon } from '../../../../components/ErrorIcon/ErrorIcon'
import { useActivity } from '../../../../hooks/useActivity'
import { useProgress } from '../../../../hooks/useProgress'
import { PHASES } from '../../../../utils/constants/phases.constants'

// region COMPONENTE
const Act4G = ({ navigation }) => {
  const [errores, setErrores] = useState(0)
  const [textMessage, setTextMessage] = useState('')
  const [estampillasAmarillas, setEstampillasAmarillas] = useState(0)
  const [estampillasAzules, setEstampillasAzules] = useState(0)
  const [estampillasMoradas, setEstampillasMoradas] = useState(0)
  const [nivel, setNivel] = useState(0)
  const puntaje = estampillasAmarillas + estampillasAzules + estampillasMoradas
  const puntajeRef = useRef(0)
  const mensajeEnColaRef = useRef(false)
  const [startedAt, setStartedAt] = useState(new Date().toISOString())
  const { getActivity } = useActivity()
  const {
    title,
    numberOfAttempts,
    _id: _idActivity,
  } = getActivity(PHASES.generalization, 4)
  const { submitProgress } = useProgress()

  const speechTimerRef = useRef(null)
  const textTimerRef = useRef(null)

  const resetGame = () => {
    setErrores(0)
    setEstampillasAmarillas(0)
    setEstampillasAzules(0)
    setEstampillasMoradas(0)
    setNivel(0)
  }

  useEffect(() => {
    puntajeRef.current = puntaje
  }, [puntaje])

  // Limpiar timers al desmontar
  useEffect(() => {
    return () => {
      clearTimeout(speechTimerRef.current)
      clearTimeout(textTimerRef.current)
      Speech.stop()
    }
  }, [])

  const handleFinalWin = useCallback(() => {
    const body = {
      _idActivity,
      approved: true,
      numberOfErrors: errores,
      startedAt,
      endedAt: new Date().toISOString(),
      score: puntajeRef.current,
    }
    console.warn(
      '🎉 Actividad generalización 4 completada. Enviando progreso:',
      body,
    )
    submitProgress(body)
    setNivel(prev => prev + 1)
  }, [_idActivity, errores, startedAt, submitProgress])

  useEffect(() => {
    if (errores > 0 && errores % 4 === 0 && !mensajeEnColaRef.current) {
      mensajeEnColaRef.current = true
      mostrarMensaje('¡Intentemos de nuevo!', 2000)
      setTimeout(() => {
        mensajeEnColaRef.current = false
      }, 2500)
    }
  }, [errores])

  useEffect(() => {
    if (errores >= numberOfAttempts) {
      const body = {
        _idActivity,
        approved: false,
        numberOfErrors: errores,
        startedAt,
        endedAt: new Date().toISOString(),
        score: puntajeRef.current,
      }
      console.warn(
        '❌ Intento fallido en generalización 4. Enviando progreso:',
        body,
      )
      submitProgress(body)
      resetGame()
    }
  }, [errores])

  //region VOZ
  const mostrarMensaje = useCallback((mensaje, time) => {
    // Cancelar timers previos
    clearTimeout(speechTimerRef.current)
    clearTimeout(textTimerRef.current)

    Speech.stop()
    setTextMessage(mensaje)

    speechTimerRef.current = setTimeout(() => {
      try {
        Speech.speak(mensaje, {
          language: 'es-ES',
          pitch: 1.0,
          rate: 1.0,
          onDone: () => {
            console.log('🔊 Speech.speak DONE')
          },
          onError: error => {
            console.warn('Speech error:', error)
          },
        })
      } catch (error) {
        console.warn('Speech speak error:', error)
      }
    }, 100)

    textTimerRef.current = setTimeout(() => {
      setTextMessage('')
    }, time)
  }, [])

  // region PANTALLA
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ImageBackground source={imagenes.fondo} style={styles.pantalla}>
        {nivel >= 3 ? (
          <TouchableOpacity
            style={StyleSheet.absoluteFill}
            onPress={() => navigation.navigate(RP.generalization.five)}
          >
            <View style={styles.celebrationContainer}>
              <LottieView
                source={celebracion}
                autoPlay
                loop
                style={styles.celebrationAnimation}
              />
              <Text style={styles.congratsText}>¡Felicidades!</Text>
              <Text style={styles.subText}>¡Lo lograste!</Text>
            </View>
          </TouchableOpacity>
        ) : (
          <>
            <View style={{ marginLeft: 40, alignSelf: 'flex-start', width: '100%' }}>
              <Text style={styles.instructions1}>{title}</Text>
            </View>
            <View style={styles.innerContainer}>
              {textMessage && (
                <View style={styles.contenedorBocina}>
                  <Image style={styles.bocina} source={imagenes.bocina} />
                  <Text style={styles.bocinaText}>{textMessage}</Text>
                </View>
              )}
              <View style={styles.contenedorActividad}>
                {nivel === 0 && errores < numberOfAttempts && (
                  <Parte1
                    aumentarErrores={() => setErrores(errores + 1)}
                    aumentarEstampillasAmarillas={() =>
                      setEstampillasAmarillas(estampillasAmarillas + 1)
                    }
                    setNivelSuperado={() => setNivel(nivel + 1)}
                    mostrarMensaje={mostrarMensaje}
                  />
                )}
                {nivel === 1 && (
                  <Parte2
                    aumentarErrores={() => setErrores(errores + 1)}
                    aumentarEstampillasAzules={() =>
                      setEstampillasAzules(estampillasAzules + 1)
                    }
                    setNivelSuperado={() => setNivel(nivel + 1)}
                    mostrarMensaje={mostrarMensaje}
                  />
                )}
                {nivel === 2 && (
                  <Parte3
                    aumentarErrores={() => setErrores(errores + 1)}
                    aumentarEstampillasMoradas={() =>
                      setEstampillasMoradas(estampillasMoradas + 1)
                    }
                    setNivelSuperado={handleFinalWin}
                    mostrarMensaje={mostrarMensaje}
                  />
                )}
              </View>
              <BlurView intensity={200} style={styles.blurPuntaje}>
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate(RP.generalization.five)
                  }}
                >
                  <View>
                    <Text style={[styles.txtpuntaje]}>PUNTAJE</Text>
                  </View>
                </TouchableOpacity>
                <View style={styles.viewScore}>
                  <Text style={{ fontSize: 40 }}>{puntaje}</Text>
                </View>

                {/* ESTAMPILLAS */}
                {[
                  { color: 'Amarilla', estampillas: estampillasAmarillas },
                  { color: 'Azul', estampillas: estampillasAzules },
                  { color: 'Morada', estampillas: estampillasMoradas },
                ].map(({ color, estampillas }) => (
                  <View style={{ flexDirection: 'row' }} key={color}>
                    <View>
                      <Animatable.Image
                        {...(estampillas > 0 ? animaciones.rotar : {})}
                        style={[
                          styles.estampillas,
                          {
                            opacity: estampillas > 0 ? 1 : 0.3,
                          },
                        ]}
                        source={imagenes[`estampilla${color}`]}
                      />
                    </View>
                    <View style={{ alignSelf: 'flex-end', flexDirection: 'row' }}>
                      <Text style={styles.txtPuntajeInterno}> x </Text>
                      <Text style={styles.txtPuntajeInterno}>{estampillas}</Text>
                    </View>
                  </View>
                ))}
                <ErrorIcon
                  style={styles.errorIcon}
                  textStyle={styles.errorText}
                  errorText={`${errores}/${numberOfAttempts}`}
                />
              </BlurView>
            </View>
          </>
        )}
      </ImageBackground>
    </GestureHandlerRootView>
  )
}

export default Act4G

