import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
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
import styles from './components/styles'
import { imagenes, celebracion, animaciones } from './components/assets'
import Juego from './components/Juego'
import { RP } from '../../../../utils/constants/routes.constants'
import { useActivity } from '../../../../hooks/useActivity'
import { PHASES } from '../../../../utils/constants/phases.constants'
import { ErrorIcon } from '../../../../components/ErrorIcon/ErrorIcon'

const MAX_ERRORES = 3

// region COMPONENTE

const EstadisticasPanel = ({
  puntaje,
  estampillasAmarillas,
  estampillasAzules,
  estampillasMoradas,
  errores,
  onNavigate,
}) => {
  return (
    <BlurView intensity={200} style={styles.blurPuntaje}>
      <View>
        <TouchableOpacity onPress={onNavigate}>
          <Text style={styles.txtpuntaje}>PUNTAJE</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.viewScore}>
        <Text style={{ fontSize: 40 }}>{puntaje}</Text>
      </View>
      {[
        {
          color: 'Amarilla',
          estampillas: estampillasAmarillas,
        },
        { color: 'Azul', estampillas: estampillasAzules },
        { color: 'Morada', estampillas: estampillasMoradas },
      ].map(({ color, estampillas }) => (
        <View style={{ flexDirection: 'row' }} key={color}>
          <View>
            <Animatable.Image
              {...animaciones.rotar}
              style={styles.estampillas}
              source={imagenes[`estampilla${color}`]}
            />
          </View>
          <View
            style={{
              alignSelf: 'flex-end',
              flexDirection: 'row',
            }}
          >
            <Text style={styles.txtPuntajeInterno}> x </Text>
            <Text style={styles.txtPuntajeInterno}>{estampillas}</Text>
          </View>
        </View>
      ))}
      <ErrorIcon
        style={styles.errorIcon}
        textStyle={styles.errorText}
        errorText={`${errores}/10`}
      />
    </BlurView>
  )
}

const Act3A = ({ navigation }) => {
  const { getActivity } = useActivity()

  // ✅ CAMBIO: Memoizar el resultado de getActivity para evitar recalculos
  const activityData = useMemo(
    () => getActivity(PHASES.association, 3),
    [getActivity]
  )

  const { title } = activityData

  const isInitialized = useRef(false)
  const speechTimeoutRef = useRef(null)

  console.log(
    'inicio componente Act3 ',
    ++Act3A.renderCount || (Act3A.renderCount = 1)
  )

  const [nivelSuperado, setNivelSuperado] = useState(false)
  const [puntaje, setPuntaje] = useState(0)
  const [errores, setErrores] = useState(0)
  const [textMessage, setTextMessage] = useState('')
  const [estampillasAmarillas, setEstampillasAmarillas] = useState(0)
  const [estampillasAzules, setEstampillasAzules] = useState(0)
  const [estampillasMoradas, setEstampillasMoradas] = useState(0)

  // ✅ CAMBIO CRÍTICO: useCallback estable que NO causa re-renders innecesarios
  const mostrarMensaje = useCallback((mensaje, time) => {
    // Limpiar timeout anterior si existe
    if (speechTimeoutRef.current) {
      clearTimeout(speechTimeoutRef.current)
    }

    setTextMessage(mensaje)
    Speech.speak(mensaje, {
      language: 'es-ES',
      pitch: 1.0,
      rate: 1.0,
    })

    speechTimeoutRef.current = setTimeout(() => {
      setTextMessage('')
      speechTimeoutRef.current = null
    }, time)
  }, []) // ✅ Sin dependencias = función estable

  useEffect(() => {
    if (errores === 0) return
    console.log('Effect errores ejecutado:', errores)
    if (errores > 0 && errores % 3 === 0)
      mostrarMensaje('¡Intentemos de nuevo!', 2000)
    if (errores >= MAX_ERRORES) {
      resetGame()
    }
  }, [errores, mostrarMensaje])

  useEffect(() => {
    if (isInitialized.current) return
    console.log('Inicializando Activity3 - sin mensajes')
    isInitialized.current = true

    // ✅ Cleanup del timeout al desmontar
    return () => {
      if (speechTimeoutRef.current) {
        clearTimeout(speechTimeoutRef.current)
      }
    }
  }, [])

  // ✅ CAMBIO CRÍTICO: Todos los callbacks con dependencias mínimas
  const resetGame = useCallback(() => {
    setPuntaje(0)
    setErrores(0)
    setEstampillasAmarillas(0)
    setEstampillasAzules(0)
    setEstampillasMoradas(0)
  }, [])

  // ✅ CAMBIO: Usar funciones inline para evitar recrear callbacks
  const aumentarPuntaje = useCallback(() => setPuntaje(prev => prev + 1), [])
  const aumentarErrores = useCallback(() => setErrores(prev => prev + 1), [])
  const aumentarEstampillasAmarillas = useCallback(
    () => setEstampillasAmarillas(prev => prev + 1),
    []
  )
  const aumentarEstampillasAzules = useCallback(
    () => setEstampillasAzules(prev => prev + 1),
    []
  )
  const aumentarEstampillasMoradas = useCallback(
    () => setEstampillasMoradas(prev => prev + 1),
    []
  )
  const setNivelSuperados = useCallback(() => setNivelSuperado(true), [])

  // ✅ CAMBIO: Memoizar callback de navegación
  const handleNavigate = useCallback(() => {
    navigation.navigate(RP.association.four)
  }, [navigation])

  // ✅ CAMBIO CRÍTICO: Memoizar las props del componente Juego
  const juegoCallbacks = useMemo(
    () => ({
      aumentarPuntaje,
      aumentarErrores,
      aumentarEstampillasAmarillas,
      aumentarEstampillasAzules,
      aumentarEstampillasMoradas,
      setNivelSuperados,
      mostrarMensaje,
    }),
    [
      aumentarPuntaje,
      aumentarErrores,
      aumentarEstampillasAmarillas,
      aumentarEstampillasAzules,
      aumentarEstampillasMoradas,
      setNivelSuperados,
      mostrarMensaje,
    ]
  )

  return (
    <ImageBackground source={imagenes.fondo} style={styles.pantalla}>
      {nivelSuperado ? (
        <View style={StyleSheet.absoluteFill}>
          <TouchableOpacity style={StyleSheet.absoluteFill} onPress={handleNavigate}>
            <BlurView intensity={180} style={StyleSheet.absoluteFill}>
              <LottieView source={celebracion} autoPlay loop style={styles.lottie} />
              <Animatable.Text
                animation={'rubberBand'}
                duration={2000}
                iterationCount={2}
                style={styles.floatingText}
              >
                ¡Felicidades lo Lograste!
              </Animatable.Text>
            </BlurView>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <View style={{ marginLeft: 40, alignSelf: 'flex-start' }}>
            <Text style={styles.instructions1}>{title}</Text>
          </View>
          <View style={styles.innerContainer}>
            {/* CONTENEDOR DEL JUEGO */}
            {textMessage && (
              <View style={styles.contenedorBocina}>
                <Image style={styles.bocina} source={imagenes.bocina} />
                <Text style={styles.bocinaText}>{textMessage}</Text>
              </View>
            )}

            {/* JUEGO */}
            <View style={styles.contenedorActividad}>
              {errores < MAX_ERRORES && <Juego {...juegoCallbacks} />}
            </View>

            {/* ✅ CAMBIO: Componente separado para evitar re-renders */}
            <EstadisticasPanel
              puntaje={puntaje}
              estampillasAmarillas={estampillasAmarillas}
              estampillasAzules={estampillasAzules}
              estampillasMoradas={estampillasMoradas}
              errores={errores}
              onNavigate={handleNavigate}
            />
          </View>
        </>
      )}
    </ImageBackground>
  )
}

export default Act3A
