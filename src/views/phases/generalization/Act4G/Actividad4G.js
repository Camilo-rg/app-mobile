import React, { useState, useEffect } from 'react'
import {
  View,
  Image,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
} from 'react-native'
import * as ScreenOrientation from 'expo-screen-orientation'
import { BlurView } from 'expo-blur'
import * as Animatable from 'react-native-animatable'
import LottieView from 'lottie-react-native'
import * as Speech from 'expo-speech'
import styles from './componentes4g/styles'
import { imagenes, celebracion, animaciones } from './componentes4g/assets'
import Parte1 from './componentes4g/Parte1'
import Parte2 from './componentes4g/Parte2'
import Parte3 from './componentes4g/Parte3'
import { RP } from '../../../../utils/constants/routes.constants'
import * as NavigationBar from 'expo-navigation-bar'

const MAX_ERRORES = 20

// region COMPONENTE
const Act4G = ({ navigation }) => {
  const [puntaje, setPuntaje] = useState(0)
  const [errores, setErrores] = useState(0)
  const [textMessage, setTextMessage] = useState('')
  const [estampillasAmarillas, setEstampillasAmarillas] = useState(0)
  const [estampillasAzules, setEstampillasAzules] = useState(0)
  const [estampillasMoradas, setEstampillasMoradas] = useState(0)
  const [nivel, setNivel] = useState(0)

  // Siguiente pantalla después de un delay
  /*useEffect(() => {
      const timer = setTimeout(() => {
        navigation.navigate('Actividad1A');
      }, 3000);
  
      return () => clearTimeout(timer); // Limpieza al salir de la pantalla
    }, [navigation]);*/

  useEffect(() => {
    navigation.setOptions({
      headerShown: false,
    })
    NavigationBar.setVisibilityAsync('hidden')
    ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE)
    return () => {
      ScreenOrientation.unlockAsync()
    }
  }, [])

  const resetGame = () => {
    setPuntaje(0)
    setErrores(0)
    setEstampillasAmarillas(0)
    setEstampillasAzules(0)
    setEstampillasMoradas(0)
    setNivel(0)
  }

  useEffect(() => {
    if (errores % 4 === 0) mostrarMensaje('¡Intentemos de nuevo!', 2000)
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
      {nivel >= 3 ? (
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
              Actividad 4: Patinando en la disco
            </Text>
          </View>
          <View style={styles.innerContainer}>
            {/* CONTENDEOR DEL JUEGO */}
            {textMessage && (
              <View style={styles.contenedorBocina}>
                <Image style={styles.bocina} source={imagenes.bocina} />
                <Text style={styles.bocinaText}>{textMessage}</Text>
              </View>
            )}

            {/* JUEGO */}
            <View style={styles.contenedorActividad}>
              {nivel === 0 && errores < MAX_ERRORES && (
                <Parte1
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
              <View style={{ flexDirection: 'row' }}>
                <Text
                  style={[styles.txtpuntaje, { fontSize: 18 }, { color: 'red' }]}
                >
                  Errores{' '}
                </Text>
                <Text
                  style={[
                    styles.txtPuntajeInterno,
                    { fontSize: 20 },
                    { color: 'red' },
                  ]}
                >
                  x {errores}
                </Text>
              </View>
            </BlurView>
          </View>
        </>
      )}

      {/* Botón de navegación */}
      {/* <View style={{ alignSelf: "flex-end" }}>
        <TouchableOpacity
          style={styles.cajaBoton}
          //onPress={() => navigation.navigate("Actividad3")}
        >
          <Text style={styles.TextoBoton}>----►</Text>
        </TouchableOpacity>
      </View> */}
    </ImageBackground>
  )
}

export default Act4G
