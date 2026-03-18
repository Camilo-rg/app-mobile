import { useRef, useState, useEffect } from 'react'
import {
  View,
  StyleSheet,
  Image,
  Text,
  ImageBackground,
  TouchableOpacity,
} from 'react-native'
import { BlurView } from 'expo-blur'
import * as Animatable from 'react-native-animatable'
import LottieView from 'lottie-react-native'
import * as Speech from 'expo-speech'
import { imagenes, celebracion } from './components/assets.js'
import {
  Draggable,
  DragDropContextProvider,
  Droppable,
} from './components/dragAndDrope.js'
import styles from './components/styles.js'
import { RP } from '../../../../utils/constants/routes.constants.js'
import { ErrorIcon } from '../../../../components/ErrorIcon/ErrorIcon.js'
import { useActivity } from '../../../../hooks/useActivity.js'
import { useProgress } from '../../../../hooks/useProgress.js'
import { PHASES } from '../../../../utils/constants/phases.constants.js'
import { useSpeech } from '../../../../hooks/useSpeech.js'

// Frutas
const frutasInitialList = [
  { id: 'fresa', nombre: 'fresa', imagen: imagenes.fresa },
  { id: 'naranja', nombre: 'naranja', imagen: imagenes.naranja },
  { id: 'cereza', nombre: 'cereza', imagen: imagenes.cereza },
  { id: 'sandia', nombre: 'sandia', imagen: imagenes.sandia },
  { id: 'banano', nombre: 'banano', imagen: imagenes.banano },
  { id: 'uva', nombre: 'uva', imagen: imagenes.uva },
]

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

// region ACT3C
const Act3C = ({ navigation }) => {
  const [nivel, setNivel] = useState(1)
  const frutasPorBolsa = useRef(3)
  const [errores, setErrores] = useState(0)
  const [bolsasDeFrutas, setBolsasDeFrutas] = useState(frutasInitialList)
  const [frutas, setFrutas] = useState(frutasInitialList)
  const [showCelebration, setShowCelebration] = useState(false)
  const [textMessage, setTextMessage] = useState('')
  const [estampillaAmarilla, setEstampillaAmarilla] = useState(false)
  const [estampillaAzul, setEstampillaAzul] = useState(false)
  const [estampillaMorada, setEstampillaMorada] = useState(false)
  const [startedAt, setStartedAt] = useState(new Date().toISOString())
  const { getActivity } = useActivity()
  const {
    title,
    description: rawDescription,
    numberOfAttempts,
    _id: _idActivity,
  } = getActivity(PHASES.classification, 3)
  const { submitProgress } = useProgress()
  const description = Array.isArray(rawDescription)
    ? rawDescription[0]
    : rawDescription
  const bolsasLlenas = useRef(0)
  const { speak } = useSpeech(null)

  const puntaje =
    (estampillaAmarilla ? 1 : 0) +
    (estampillaAzul ? 1 : 0) +
    (estampillaMorada ? 1 : 0)

  useEffect(() => {
    mostrarMensaje('Arrastra la fruta a su costal correspondiente.', 3000)
  }, [])

  //region VOZ
  const mostrarMensaje = async (mensaje, time) => {
    setTextMessage(mensaje)
    Speech.speak(mensaje, {
      language: 'es-ES',
      rate: 1.0,
      pitch: 1,
    })

    setTimeout(() => {
      setTextMessage('')
    }, time)
  }

  // Reiniciar juego cada que cambia el nivel
  useEffect(() => {
    if (nivel === 4) {
      // Acción cuando el nivel sea 4
      setFrutas([])
      setShowCelebration(true)
    } else {
      iniciarJuego()
    }
  }, [nivel])

  //region INICIAR

  const iniciarJuego = () => {
    setErrores(0)
    bolsasLlenas.current = 0
    const arrayListbolsas = obtenerBolsasDeFrutas(frutasInitialList, nivel * 2)
    const arrayListFrutas = obtenerFrutas(
      arrayListbolsas,
      frutasPorBolsa.current,
      2,
      75,
      5,
      40,
    )
    setBolsasDeFrutas(arrayListbolsas)
    setFrutas(arrayListFrutas)
  }

  const obtenerBolsasDeFrutas = (frutas, cantidad) => {
    if (frutas.length < cantidad) cantidad = frutas.length
    const indicesAleatorios = new Set()
    while (indicesAleatorios.size < cantidad) {
      indicesAleatorios.add(Math.floor(Math.random() * frutas.length))
    }

    return Array.from(indicesAleatorios).map(index => ({
      ...frutas[index],
      frutasCount: 0,
    }))
  }

  const obtenerFrutas = (frutas, cantidad, minX, maxX, minY, maxY) => {
    let idCounter = 0
    return frutas.flatMap(fruta =>
      Array.from({ length: cantidad }, () => {
        const x = Math.floor(Math.random() * (maxX - minX + 1)) + minX || 0
        const y = Math.floor(Math.random() * (maxY - minY + 1)) + minY || 0
        return {
          nombre: fruta.nombre,
          imagen: fruta.imagen,
          id: `${fruta.id}-${idCounter++}`,
          x: x,
          y: y,
        }
      }),
    )
  }

  // region LOGICA JUEGO
  const handleDrop = (item, droppableId) => {
    if (item.nombre !== droppableId) {
      const newError = errores + 1
      setErrores(newError)
      if (newError >= numberOfAttempts) {
        const body = {
          _idActivity,
          approved: false,
          numberofErrors: numberOfAttempts,
          startedAt,
          endedAt: new Date().toISOString(),
          score: puntaje,
        }
        speak('Volvamos a intentarlo, tu puedes!')
        console.warn(`❌ Fallaste en nivel ${nivel}. Enviando datos:`, body)
        submitProgress(body)
        setTimeout(() => {
          iniciarJuego()
        }, 500)
        return
      }
      return
    }
    //caso exito
    const newFrutas = frutas.filter(fruta => fruta.id !== item.id)
    let bolsasLlenasNow = bolsasLlenas.current
    const newBolsasDeFrutas = bolsasDeFrutas.map(bolsa => {
      if (bolsa.id === droppableId) {
        const frutasActuales = bolsa.frutasCount + 1
        if (frutasActuales >= frutasPorBolsa.current) {
          bolsasLlenasNow++
        }
        return { ...bolsa, frutasCount: frutasActuales }
      }
      return bolsa
    })

    bolsasLlenas.current = bolsasLlenasNow

    // si todas las bolsas estan llenas
    if (bolsasLlenas.current === bolsasDeFrutas.length) {
      if (nivel === 1 && !estampillaAmarilla) {
        setEstampillaAmarilla(true)
      } else if (nivel === 2 && !estampillaAzul) {
        setEstampillaAzul(true)
      } else if (nivel === 3 && !estampillaMorada) {
        setEstampillaMorada(true)
        const body = {
          _idActivity,
          approved: true,
          numberofErrors: errores,
          startedAt,
          endedAt: new Date().toISOString(),
          score: 3,
        }
        console.warn('🎉 Actividad completada. Enviando progreso:', body)
        submitProgress(body)
      }
      // Avanzar al siguiente nivel
      setNivel(nivel + 1)
    } else {
      // Si aún faltan bolsas por llenar
      setFrutas(newFrutas)
      setBolsasDeFrutas(newBolsasDeFrutas)
    }
  }

  // region PANTALLA
  return (
    <ImageBackground source={imagenes.fondo} style={styles.container}>
      {showCelebration ? (
        <BlurView intensity={180} style={StyleSheet.absoluteFill}>
          <TouchableOpacity
            style={StyleSheet.absoluteFill}
            onPress={() => navigation.navigate(RP.classification.four)}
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
                animation='bounceIn'
                duration={3000}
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
            <DragDropContextProvider
              key={`nivel-${nivel}-${errores}`}
              style={styles.contenedorActividad}
            >
              <ImageBackground
                style={styles.contenedorFrutas}
                source={imagenes.mesa}
                resizeMode='cover'
              >
                {frutas.map((fruta, index) => (
                  <Draggable
                    key={fruta.id}
                    id={index}
                    item={fruta}
                    style={[
                      styles.frutasDragZone,
                      { top: `${fruta.y || 0}%` },
                      { left: `${fruta.x || 0}%` },
                    ]}
                    onDrop={handleDrop}
                  >
                    <Image style={styles.frutas} source={fruta.imagen} />
                  </Draggable>
                ))}
              </ImageBackground>

              {/* Contenedor de bolsas */}
              <View style={styles.contenedorBolsas}>
                {bolsasDeFrutas.map((fruta, index) => (
                  <Droppable
                    key={fruta.id}
                    id={index}
                    droppableId={fruta.id}
                    style={styles.bolsasDropZone}
                  >
                    <Animatable.View
                      {...animaciones.pulso}
                      style={styles.bolsasFondo}
                    >
                      <Image
                        style={{
                          height: '100%',
                          width: '100%',
                          resizeMode: 'stretch',
                        }}
                        source={imagenes.bolsa}
                      />
                      <Image style={styles.bolsasItem} source={fruta.imagen} />
                    </Animatable.View>
                  </Droppable>
                ))}
              </View>
              <TouchableOpacity
                style={styles.bocinaImg}
                onPress={() => mostrarMensaje(description, 3000)}
              >
                <Animatable.Image
                  {...animaciones.bocina}
                  style={styles.bocinaImg}
                  source={require('../../../../assets/bocina2.png')}
                />
              </TouchableOpacity>
            </DragDropContextProvider>

            {/* Puntuación */}
            <BlurView intensity={200} style={styles.blurPuntaje}>
              <View>
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate(RP.classification.four)
                  }}
                >
                  <Text style={styles.txtpuntaje}>PUNTAJE</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.viewScore}>
                <Text style={{ fontSize: 40 }}>{puntaje}</Text>
              </View>

              {/* Estampillas */}
              {[
                { color: 'Amarilla', ganada: estampillaAmarilla, nivel: 1 },
                { color: 'Azul', ganada: estampillaAzul, nivel: 2 },
                { color: 'Morada', ganada: estampillaMorada, nivel: 3 },
              ].map(({ color, ganada }) => (
                <View style={{ flexDirection: 'row' }} key={color}>
                  <View>
                    <Animatable.Image
                      {...(ganada ? animaciones.rotar : {})}
                      style={[styles.estampillas, { opacity: ganada ? 1 : 0.3 }]}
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
                    <Text style={styles.txtPuntajeInterno}>
                      {ganada ? '1' : '0'}
                    </Text>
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

export default Act3C
