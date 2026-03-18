import { useState, useEffect, useRef } from 'react'
import {
  View,
  Image,
  Text,
  ImageBackground,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
} from 'react-native'
import { BlurView } from 'expo-blur'
import * as Animatable from 'react-native-animatable'
import {
  DragDropContextProvider,
  Draggable,
  Droppable,
} from './components/dragAndDrope'
import LottieView from 'lottie-react-native'
import * as Speech from 'expo-speech'
import styles from './components/styles'
import { imagenes, celebracion } from './components/assets'
import { RP } from '../../../../utils/constants/routes.constants'
import { ErrorIcon } from '../../../../components/ErrorIcon/ErrorIcon'
import { useActivity } from '../../../../hooks/useActivity'
import { useProgress } from '../../../../hooks/useProgress'
import { PHASES } from '../../../../utils/constants/phases.constants'
import { useSpeech } from '../../../../hooks/useSpeech'

// kits
const kitsList = [
  { target: 'basura', imagen: imagenes.kitBasura },
  { target: 'lavamanos', imagen: imagenes.kitLavamanos },
  { target: 'ducha', imagen: imagenes.kitDucha },
  { target: 'inodoro', imagen: imagenes.kitInodoro },
]
// Animaciones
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
  bocina: {
    animation: 'tada',
    duration: 1500,
    easing: 'ease-in-out',
    iterationCount: 'infinite',
  },
}
// region COMPONENTE
const Act5S = ({ navigation }) => {
  const [nivelSuperado, setNivelSuperado] = useState(false)
  const [puntaje, setPuntaje] = useState(0)
  const [errores, setErrores] = useState(0)
  const isMountedRef = useRef(true)
  const timeoutsRef = useRef([])
  const [kits, setKits] = useState([])
  const [showCelebration, setShowCelebration] = useState(false)
  const [textMessage, setTextMessage] = useState('')
  const [estampillasAmarillas, setEstampillasAmarillas] = useState(0)
  const [estampillasAzules, setEstampillasAzules] = useState(0)
  const [estampillasMoradas, setEstampillasMoradas] = useState(0)
  const [containerLayout, setContainerLayout] = useState(null)
  const [startedAt, setStartedAt] = useState(new Date().toISOString())
  const { getActivity } = useActivity()
  const {
    title,
    description: rawDescription,
    numberOfAttempts,
    _id: _idActivity,
  } = getActivity(PHASES.selection, 5)
  const { submitProgress } = useProgress()
  const description = Array.isArray(rawDescription)
    ? rawDescription[0]
    : rawDescription
  const { speak } = useSpeech(null)

  const handleLayout = event => {
    const { x, y, width, height } = event.nativeEvent.layout
    setContainerLayout({ x, y, width, height })
  }

  useEffect(() => {
    isMountedRef.current = true
    return () => {
      isMountedRef.current = false
      timeoutsRef.current.forEach(clearTimeout)
      Speech.stop()
    }
  }, [])

  //region VOZ
  const mostrarMensaje = (mensaje, time) => {
    if (!isMountedRef.current) return
    setTextMessage(mensaje)
    Speech.speak(mensaje, { language: 'es' })
    const t = setTimeout(() => {
      if (isMountedRef.current) setTextMessage('')
    }, time)
    timeoutsRef.current.push(t)
  }

  useEffect(() => {
    mostrarMensaje(
      'Selecciona kits de limpieza y arrástralos al lugar correspondiente.',
      5000,
    )
    startGame()
  }, [])

  //region INICIAR
  const startGame = () => {
    setErrores(0)
    setPuntaje(0)
    setEstampillasAmarillas(0)
    setEstampillasAzules(0)
    setEstampillasMoradas(0)
    setKits(obtenerKits())
  }

  const obtenerKits = () => {
    return kitsList.map((kit, index) => ({ ...kit, id: index, usado: false }))
  }
  const score = estampillasAmarillas + estampillasAzules + estampillasMoradas
  // region LOGICA JUEGO
  const handleDrop = (item, droppableId) => {
    // En caso de error
    if (item.target !== droppableId) {
      const nuevoErrores = errores + 1
      if (nuevoErrores >= numberOfAttempts) {
        const body = {
          _idActivity,
          approved: false,
          numberOfErrors: nuevoErrores,
          startedAt,
          endedAt: new Date().toISOString(),
          score, // Score actual (estampillas ganadas antes de fallar)
        }
        console.warn('❌ Fallaste. Enviando datos:', body)
        submitProgress(body)
        startGame()
        mostrarMensaje(description, 5000)
        setErrores(0)
        setEstampillasAmarillas(0)
        setEstampillasAzules(0)
        setEstampillasMoradas(0)
        setStartedAt(new Date().toISOString())
        return
      }
      if (nuevoErrores % 3 === 0) {
        mostrarMensaje('Selecciona el kit adecuado para limpiar ese lugar', 4000)
      }
      setErrores(nuevoErrores)
      return
    }
    // En caso de acierto

    const nuevosKits = kits.map(kit =>
      kit.id === item.id ? { ...kit, usado: true } : kit,
    )
    setKits(nuevosKits)

    const nuevoPuntaje = nuevosKits.filter(kit => kit.usado).length
    setPuntaje(nuevoPuntaje)

    if (nuevoPuntaje === 1 && estampillasAmarillas === 0) {
      setEstampillasAmarillas(1)
    } else if (nuevoPuntaje === 3 && estampillasAzules === 0) {
      setEstampillasAzules(1)
    } else if (nuevoPuntaje === 4 && estampillasMoradas === 0) {
      setEstampillasMoradas(1)
    }
    // Si se usó el último kit se completa el nivel
    if (nuevoPuntaje === 4) {
      const finalScore = 3
      const body = {
        _idActivity,
        approved: true,
        numberOfErrors: errores,
        startedAt,
        endedAt: new Date().toISOString(),
        score: finalScore,
      }
      console.warn('🎉 Juego completado. Enviando progreso:', body)
      submitProgress(body)
      setTimeout(() => {
        setKits([])
        setNivelSuperado(true)
        setShowCelebration(true)
        mostrarMensaje('¡Gracias por limpiar el baño!', 2000)
      }, 2000)
    }
  }

  // region PANTALLA
  return (
    <ImageBackground source={imagenes.fondo} style={styles.container}>
      <StatusBar hidden={true} />
      {showCelebration ? (
        <BlurView intensity={100} style={StyleSheet.absoluteFill}>
          <TouchableOpacity
            style={StyleSheet.absoluteFill}
            onPress={() => {
              Speech.stop()
              timeoutsRef.current.forEach(clearTimeout)
              navigation.navigate(RP.phases)
            }}
          >
            <Animatable.View
              animation='zoomIn'
              duration={1500}
              style={styles.congratulationsContainer}
            >
              <LottieView
                source={celebracion}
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
      ) : (
        <>
          <View style={{ marginLeft: 40, alignSelf: 'flex-start' }}>
            <Text style={styles.instructions1}>{title}</Text>
          </View>
          <View style={styles.innerContainer}>
            {/* Contenedor del juego  */}
            {textMessage && (
              <View style={styles.contenedorBocina}>
                <Image style={styles.bocina} source={imagenes.bocina} />
                <Text style={styles.bocinaText}>{textMessage}</Text>
              </View>
            )}
            <DragDropContextProvider style={{ flex: 1 }}>
              <View style={styles.contenedorActividad}>
                {/* Escena del baño */}
                <ImageBackground
                  style={styles.fondoEscena}
                  source={imagenes.fondoEscena}
                  resizeMode='stretch'
                  onLayout={handleLayout}
                >
                  {containerLayout && (
                    <>
                      {!kits[0].usado && (
                        <Droppable
                          id='basura'
                          droppableId='basura'
                          style={{
                            position: 'absolute',
                            bottom: 0,
                            right: 0,
                            width: containerLayout.width * 0.35,
                            height: containerLayout.height * 0.25,
                          }}
                        >
                          <Image
                            style={styles.areaImagen}
                            source={imagenes.areaBasura}
                          />
                        </Droppable>
                      )}
                      {!kits[1].usado && (
                        <Droppable
                          id='lavamanos'
                          droppableId='lavamanos'
                          style={{
                            position: 'absolute',
                            top: containerLayout.height * 0.16,
                            left: containerLayout.width * 0.46,
                            width: containerLayout.width * 0.25,
                            height: containerLayout.height * 0.6,
                          }}
                        >
                          <Image
                            style={styles.areaImagen}
                            source={imagenes.areaLavamanos}
                          />
                        </Droppable>
                      )}
                      {!kits[2].usado && (
                        <Droppable
                          id='ducha'
                          droppableId='ducha'
                          style={{
                            position: 'absolute',
                            top: containerLayout.height * 0.1,
                            left: containerLayout.width * 0.08,
                            width: containerLayout.width * 0.5,
                            height: containerLayout.height * 0.9,
                          }}
                        >
                          <Image
                            style={styles.areaImagen}
                            source={imagenes.areaDucha}
                          />
                        </Droppable>
                      )}
                      {!kits[3].usado && (
                        <Droppable
                          id='inodoro'
                          droppableId='inodoro'
                          style={{
                            position: 'absolute',
                            top: containerLayout.height * 0.47,
                            left: containerLayout.width * 0.74,
                            width: containerLayout.width * 0.15,
                            height: containerLayout.height * 0.25,
                          }}
                        >
                          <Image
                            style={styles.areaImagen}
                            source={imagenes.areaInodoro}
                          />
                        </Droppable>
                      )}
                    </>
                  )}
                  <TouchableOpacity
                    style={styles.bocinaImg}
                    onPress={() => speak(description)}
                  >
                    <Animatable.Image
                      {...animaciones.bocina}
                      style={styles.bocinaImg}
                      source={require('../../../../assets/bocina2.png')}
                    />
                  </TouchableOpacity>
                </ImageBackground>
                {/* Zonas de kist de limpieza */}
                <View style={styles.kitPanel}>
                  {kits.map(kit => (
                    <View key={kit.id} style={[styles.kitDragZone]}>
                      <Text style={styles.kitText}>{kit.target.toUpperCase()}</Text>
                      {!kit.usado && (
                        <Draggable
                          id={kit.id.toString()}
                          item={kit}
                          onDrop={handleDrop}
                        >
                          <View style={styles.kitItem}>
                            <Animatable.Image
                              {...animaciones.pulso}
                              style={styles.kitImage}
                              source={kit.imagen}
                            />
                          </View>
                        </Draggable>
                      )}
                    </View>
                  ))}
                </View>
              </View>
            </DragDropContextProvider>

            {/* Puntuación */}
            <BlurView intensity={200} style={styles.blurPuntaje}>
              <View>
                <Text style={styles.txtpuntaje}>PUNTAJE</Text>
              </View>
              <View style={styles.viewScore}>
                <Text style={{ fontSize: 40 }}>{score}</Text>
              </View>

              {/* Estampillas */}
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
                errorText={`${errores}/${numberOfAttempts}`}
              />
            </BlurView>
          </View>
        </>
      )}
    </ImageBackground>
  )
}

export default Act5S
