import { useState, useEffect } from 'react'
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
//Descripcion es texto que se reproduce al iniciar.

// region COMPONENTE
const Act3A = ({ navigation }) => {
  const { getActivity } = useActivity()
  const { title, description, numberOfAttempts, _id } = getActivity(
    PHASES.association,
    3
  )
  console.log('inicio componente')
  const [nivelSuperado, setNivelSuperado] = useState(false)
  const [puntaje, setPuntaje] = useState(0)
  const [errores, setErrores] = useState(0)
  const [textMessage, setTextMessage] = useState('')
  const [estampillasAmarillas, setEstampillasAmarillas] = useState(0)
  const [estampillasAzules, setEstampillasAzules] = useState(0)
  const [estampillasMoradas, setEstampillasMoradas] = useState(0)
  const [nivelActual, setNivelActual] = useState(0)

  //const TITULO = association.association[0].title

  const resetGame = () => {
    if (nivelActual > 0) {
      const nivelAnterior = nivelActual - 1
      setNivelActual(nivelAnterior)
      if (nivelActual === 1) {
        setEstampillasAmarillas(0)
        setPuntaje(0)
      } else if (nivelActual === 2) {
        setEstampillasAzules(estampillasAzules - 1)
        setPuntaje(puntaje - 1)
      } else if (nivelActual === 3) {
        setEstampillasMoradas(estampillasMoradas - 1)
        setPuntaje(puntaje - 1)
      }
    } else {
      setPuntaje(0)
      setEstampillasAmarillas(0)
      setEstampillasAzules(0)
      setEstampillasMoradas(0)
    }
    setErrores(0)
  }

  useEffect(() => {
    console.log('Effect 2')
    if (errores > 0 && errores % 4 === 0) {
      mostrarMensaje('¡Intentemos de nuevo!', 2000)
    }
    if (errores >= MAX_ERRORES) {
      resetGame()
    }
  }, [errores])

  //region VOZ
  const mostrarMensaje = (mensaje, time) => {
    setTextMessage(mensaje)
    Speech.speak(mensaje, {
      language: 'es-ES',
      pitch: 1.0,
      rate: 1.0,
    })
    setTimeout(() => {
      setTextMessage('')
    }, time)
  }

  // region PANTALLA
  return (
    <ImageBackground source={imagenes.fondo} style={styles.pantalla}>
      {nivelSuperado ? (
        <View style={StyleSheet.absoluteFill}>
          <TouchableOpacity
            style={StyleSheet.absoluteFill}
            onPress={() => navigation.navigate(RP.association.four)}
          >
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
              {errores < MAX_ERRORES && (
                <Juego
                  nivelActual={nivelActual}
                  setNivelActual={setNivelActual}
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
                  setNivelSuperado={() => setNivelSuperado(true)}
                  mostrarMensaje={mostrarMensaje}
                />
              )}
            </View>

            {/* PUNTUACIÓN*/}
            <BlurView intensity={200} style={styles.blurPuntaje}>
              <View>
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate(RP.association.four)
                  }}
                >
                  <Text style={styles.txtpuntaje}>PUNTAJE</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.viewScore}>
                <Text style={{ fontSize: 40 }}>{puntaje}</Text>
              </View>

              {/* ESTAMPILLAS */}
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
                      {...(estampillas > 0 ? animaciones.rotar : {})}
                      style={[
                        styles.estampillas,
                        { opacity: estampillas > 0 ? 1 : 0.3 },
                      ]}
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
                errorText={`${errores}/3`}
              />
            </BlurView>
          </View>
        </>
      )}
    </ImageBackground>
  )
}

export default Act3A
