import { useState, useEffect, useCallback } from 'react'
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
import Parte1 from './components/Parte1'
import Parte2 from './components/Parte2'
import Parte3 from './components/Parte3'
import { RP } from '../../../../utils/constants/routes.constants'
import { ErrorIcon } from '../../../../components/ErrorIcon/ErrorIcon'

const MAX_ERRORES = 10

// region COMPONENTE
const Act4G = ({ navigation }) => {
  const [puntaje, setPuntaje] = useState(0)
  const [errores, setErrores] = useState(0)
  const [textMessage, setTextMessage] = useState('')
  const [estampillasAmarillas, setEstampillasAmarillas] = useState(0)
  const [estampillasAzules, setEstampillasAzules] = useState(0)
  const [estampillasMoradas, setEstampillasMoradas] = useState(0)
  const [nivel, setNivel] = useState(0)

  useEffect(() => {
    console.log('📊 [ACTIVITY4] puntaje changed:', puntaje)
  }, [puntaje])

  useEffect(() => {
    console.log('🔊 [ACTIVITY4] textMessage changed:', textMessage)
  }, [textMessage])

  const resetGame = () => {
    setPuntaje(0)
    setErrores(0)
    setEstampillasAmarillas(0)
    setEstampillasAzules(0)
    setEstampillasMoradas(0)
    setNivel(0)
  }

  useEffect(() => {
    if (errores > 0 && errores % 4 === 0)
      mostrarMensaje('¡Intentemos de nuevo!', 2000)
    if (errores >= MAX_ERRORES) {
      resetGame()
    }
  }, [errores, mostrarMensaje, resetGame])

  //region VOZ
  const mostrarMensaje = useCallback((mensaje, time) => {
    console.log('📣 mostrarMensaje START:', mensaje, 'at', Date.now())
    setTextMessage(mensaje)
    Speech.stop()
    setTimeout(() => {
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
    })

    const timer = setTimeout(() => {
      console.log('📣 mostrarMensaje END at', Date.now())
      setTextMessage('')
    }, time)
    return () => clearTimeout(timer)
  }, [])

  // region PANTALLA
  return (
    <ImageBackground source={imagenes.fondo} style={styles.pantalla}>
      {nivel >= 2 ? (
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
          <View style={{ marginLeft: 40, alignSelf: 'flex-start' }}>
            <Text style={styles.instructions1}>
              Actividad 4: Patinando en la disco
            </Text>
          </View>
          <View style={styles.innerContainer}>
            {textMessage && (
              <View style={styles.contenedorBocina}>
                <Image style={styles.bocina} source={imagenes.bocina} />
                <Text style={styles.bocinaText}>{textMessage}</Text>
              </View>
            )}
            <View style={styles.contenedorActividad}>
              {nivel === 0 && errores < MAX_ERRORES && (
                <Parte1
                  aumentarPuntaje={() => setPuntaje(puntaje + 1)}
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
                  aumentarPuntaje={() => setPuntaje(puntaje + 1)}
                  aumentarErrores={() => setErrores(errores + 1)}
                  aumentarEstampillasAmarillas={() =>
                    setEstampillasAmarillas(estampillasAmarillas + 1)
                  }
                  aumentarEstampillasAzules={() =>
                    setEstampillasAzules(estampillasAzules + 1)
                  }
                  aumentarEstampillasMoradas={() =>
                    setEstampillasMoradas(estampillasMoradas + 1)
                  }
                  setNivelSuperado={() => setNivel(nivel + 1)}
                  mostrarMensaje={mostrarMensaje}
                />
              )}
              {nivel === 2 && (
                <Parte3
                  aumentarPuntaje={() => setPuntaje(puntaje + 1)}
                  aumentarErrores={() => setErrores(errores + 1)}
                  aumentarEstampillasAmarillas={() =>
                    setEstampillasAmarillas(estampillasAmarillas + 1)
                  }
                  aumentarEstampillasAzules={() =>
                    setEstampillasAzules(estampillasAzules + 1)
                  }
                  aumentarEstampillasMoradas={() =>
                    setEstampillasMoradas(estampillasMoradas + 1)
                  }
                  setNivelSuperado={() => setNivel(nivel + 1)}
                  mostrarMensaje={mostrarMensaje}
                />
              )}
            </View>

            {/* PUNTUACIÓN*/}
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
                      {...animaciones.rotar}
                      style={styles.estampillas}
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
                errorText={`${errores}/${MAX_ERRORES}`}
              />
            </BlurView>
          </View>
        </>
      )}
    </ImageBackground>
  )
}

export default Act4G
