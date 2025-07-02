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
//import styles from './componentes5g/styles'
import { imagenes, celebracion, animaciones } from './componentes5g/assets'
import Parte1 from './componentes5g/parte1'
import Parte2 from './componentes5g/parte2'
import Parte3 from './componentes5g/parte3'
import { RP } from '../../../../utils/constants/routes.constants'
import * as NavigationBar from 'expo-navigation-bar'

const MAX_ERRORES = 20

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
    //if (errores % 4 === 0) mostrarMensaje('¡Intentemos de nuevo!', 2000)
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
                  martinaImageSelected={martinaImageSelected}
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
            </BlurView>
          </View>
        </>
      )}
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
  pantalla: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF',
  },
  instructions1: {
    fontSize: 30,
    fontFamily: 'Akaju',
    color: '#da70d6',
    textAlign: 'left',
  },
  innerContainer: {
    flex: 0.96,
    justifyContent: 'space-between',
    flexDirection: 'row',
    width: '90%',
  },
  contenedorActividad: {
    flex: 0.78,
    backgroundColor: '#fff',
    borderRadius: 30,
    borderStyle: 'dashed',
    //borderWidth: 2,
    //borderColor: '#5f9ea0',
  },
  blurPuntaje: {
    flex: 0.2,
    overflow: 'hidden',
    borderRadius: 30,
    alignItems: 'center',
    borderStyle: 'dashed',
    //borderWidth: 2,
    //borderColor: '#5f9ea0',
  },
  viewScore: {
    alignItems: 'center',
    borderWidth: 2,
    width: '50%',
    borderRadius: 20,
  },
  estampillas: {
    width: 55,
    height: 55,
    resizeMode: 'stretch',
  },
  txtPuntajeInterno: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#06AED5',
  },
  txtpuntaje: {
    fontSize: 24,
    fontFamily: 'Ocean',
    color: '#06AED5',
  },
  cajaBoton: {
    backgroundColor: '#00bfff',
    borderRadius: 30,
    paddingVertical: 1,
    width: 50,
  },
  TextoBoton: {
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
    fontSize: 20,
  },
  contenedorBocina: {
    zIndex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
    marginLeft: 10,
    position: 'absolute',
  },
  bocina: {
    width: 30,
    height: 30,
  },
  bocinaText: {
    fontSize: 20,
    borderWidth: 1,
    borderColor: 'black',
    backgroundColor: 'white',
    paddingHorizontal: 10,
    marginLeft: 10,
  },

  //region JUEGO
  dialogoDropZone: {
    height: '40%',
    alignSelf: 'flex-end',
    position: 'relative',
  },
  dialogoImagen: {
    height: '100%',
    resizeMode: 'stretch',
    aspectRatio: 1,
  },
  personajeDropZone: {
    height: '60%',
    alignSelf: 'flex-end',
  },
  personajeImagen: {
    height: '100%',
    aspectRatio: 0.4,
    resizeMode: 'contain',
  },

  //region PARTE 1
  juego1: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: '10%',
    borderRadius: 20,
    overflow: 'hidden',
  },
  parejaEnBurbuja: {
    position: 'absolute',
    flexDirection: 'col',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '20%',
    marginHorizontal: '10%',
  },
  iconoComida: {
    width: '40%',
    height: undefined,
    resizeMode: 'contain',
    aspectRatio: 1,
  },
  iconoBebida: {
    width: '40%',
    height: undefined,
    resizeMode: 'contain',
    aspectRatio: 0.7,
  },

  //region PARTE 2
  juego2: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderRadius: 20,
    overflow: 'hidden',
  },
  patinesContainer: {
    marginTop: '12%',
    marginBottom: '10%',
    justifyContent: 'center',
    flexWrap: 'wrap',
    flex: 0.45,
    flexDirection: 'row',
  },
  iconoPatin: {
    position: 'absolute',
    width: '70%',
    height: 'auto',
    marginTop: '10%',
    marginHorizontal: '10%',
    resizeMode: 'contain',
    aspectRatio: 1,
  },

  //region PARTE 3
  juego3: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    borderRadius: 25,
    overflow: 'hidden',
  },
  celebrationContainer: {
    flex: 1,
    backgroundColor: '#F9F8FD',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  celebrationAnimation: {
    width: 700,
    height: 400,
    position: 'absolute',
  },
  congratsText: {
    fontSize: 32,
    color: '#FF6F61',
    textAlign: 'center',
    marginTop: 20,
    fontFamily: 'Ocean',
  },
  subText: {
    fontSize: 20,
    color: '#555',
    textAlign: 'center',
    marginTop: 10,
    fontFamily: 'Ocean',
  },
})
export default Act5G
