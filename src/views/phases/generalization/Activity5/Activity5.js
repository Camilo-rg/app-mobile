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
import { imagenes, celebracion, animaciones } from './components/assets'
import Parte1 from './components/parte1'
import Parte2 from './components/parte2'
import Parte3 from './components/parte3'
import Parte4 from './components/parte4'
import { RP } from '../../../../utils/constants/routes.constants'
import * as NavigationBar from 'expo-navigation-bar'
import styles from './components/styles'
import { ErrorIcon } from '../../../../components/ErrorIcon/ErrorIcon'

const MAX_ERRORES = 10

// region COMPONENTE
const Act5G = ({ navigation }) => {
  const [puntaje, setPuntaje] = useState(0)
  const [errores, setErrores] = useState(0)
  const [textMessage, setTextMessage] = useState('')
  const [estampillasAmarillas, setEstampillasAmarillas] = useState(0)
  const [estampillasAzules, setEstampillasAzules] = useState(0)
  const [estampillasMoradas, setEstampillasMoradas] = useState(0)
  const [nivel, setNivel] = useState(0)
  const [martinaImageSelected, setMartinaImageSelected] = useState(null)
  const [resetKey, setResetKey] = useState(0)

  const resetGame = () => {
    setPuntaje(0)
    setErrores(0)
    setEstampillasAmarillas(0)
    setEstampillasAzules(0)
    setEstampillasMoradas(0)
    setNivel(0)
  }

  useEffect(() => {
    NavigationBar.setVisibilityAsync('hidden')
  }, [])

  useEffect(() => {
    if (errores % 4 === 0) mostrarMensaje('¡Intentemos de nuevo!', 2000)
    if (errores >= MAX_ERRORES) {
      mostrarMensaje('Reiniciando nivel..', 2000)
      setErrores(0)
      setResetKey(prev => prev + 1)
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
      {nivel >= 4 ? (
        <TouchableOpacity
          style={StyleSheet.absoluteFill}
          onPress={() => navigation.navigate(RP.phases)}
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
              Actividad 5: ¡Vamos a pescar con Martina!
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
                  key={`part1-${resetKey}`}
                  aumentarPuntaje={() => setPuntaje(puntaje + 1)}
                  aumentarErrores={() => setErrores(errores + 1)}
                  aumentarEstampillasAmarillas={() =>
                    setEstampillasAmarillas(estampillasAmarillas + 1)
                  }
                  setNivelSuperado={() => setNivel(nivel + 1)}
                  mostrarMensaje={mostrarMensaje}
                  setMartinaImageSelected={setMartinaImageSelected}
                />
              )}
              {nivel === 1 && (
                <Parte2
                  key={`part2-${resetKey}`}
                  aumentarPuntaje={() => setPuntaje(puntaje + 1)}
                  aumentarErrores={() => setErrores(errores + 1)}
                  aumentarEstampillasAzules={() =>
                    setEstampillasAzules(estampillasAzules + 1)
                  }
                  setNivelSuperado={() => setNivel(nivel + 1)}
                  mostrarMensaje={mostrarMensaje}
                  martinaImageSelected={martinaImageSelected}
                />
              )}
              {nivel === 2 && (
                <Parte3
                  key={`part3-${resetKey}`}
                  aumentarPuntaje={() => setPuntaje(puntaje + 1)}
                  aumentarErrores={() => setErrores(errores + 1)}
                  setNivelSuperado={() => setNivel(nivel + 1)}
                  mostrarMensaje={mostrarMensaje}
                  martinaImageSelected={martinaImageSelected}
                />
              )}
              {nivel === 3 && (
                <Parte4
                  key={`part4-${resetKey}`}
                  aumentarPuntaje={() => setPuntaje(puntaje + 1)}
                  aumentarErrores={() => setErrores(errores + 1)}
                  aumentarEstampillasMoradas={() =>
                    setEstampillasMoradas(estampillasMoradas + 1)
                  }
                  mostrarMensaje={mostrarMensaje}
                  setNivelSuperado={() => setNivel(nivel + 1)}
                  martinaImageSelected={martinaImageSelected}
                />
              )}
            </View>
            <BlurView intensity={200} style={styles.blurPuntaje}>
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate(RP.phases)
                }}
              >
                <View>
                  <Text style={[styles.txtpuntaje]}>PUNTAJE</Text>
                </View>
              </TouchableOpacity>
              <View style={styles.viewScore}>
                <Text style={{ fontSize: 40 }}>{puntaje}</Text>
              </View>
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
                        { opacity: estampillas > 0 ? 1 : 0.3 },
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
                errorText={`${errores}/${MAX_ERRORES}`}
              />
            </BlurView>
          </View>
        </>
      )}
    </ImageBackground>
  )
}

export default Act5G
