import { useState, useEffect, useRef } from 'react'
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

const listaDeFrutas = [
  {
    nombre: 'limon',
    imagen: [imagenes.limon, imagenes.limon_pila],
    caracteristicas: [
      { nombre: 'Ácido', color: '#fff2a9' },
      { nombre: 'Pequeño', color: '#a1a1ff' },
      { nombre: 'Verde', color: '#9cff9c' },
    ],
    id: 0,
  },
  {
    nombre: 'manzana',
    imagen: [imagenes.manzana, imagenes.manzana_pila],
    caracteristicas: [
      { nombre: 'Dulce', color: '#ff88ff' },
      { nombre: 'Mediana', color: '#a1ffff' },
      { nombre: 'Roja', color: '#ff8480' },
    ],
    id: 1,
  },
  {
    nombre: 'uva',
    imagen: [imagenes.uva, imagenes.uva_pila],
    caracteristicas: [
      { nombre: 'Redondas', color: '#82fff5' },
      { nombre: 'Pequeñas', color: '#ff7e7e' },
      { nombre: 'Moradas', color: '#da89ff' },
    ],
    id: 2,
  },
  {
    nombre: 'pina',
    imagen: [imagenes.pina, imagenes.pina_pila],
    caracteristicas: [
      { nombre: 'Amarilla', color: '#ff8480' },
      { nombre: 'Grande', color: '#a1ffff' },
      { nombre: 'Dulce y ácida', color: '#a1a1ff' },
    ],
    id: 3,
  },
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

// region COMPONENTE
const Act3D = ({ navigation }) => {
  const [nivelSuperado, setNivelSuperado] = useState(false)
  const [errores, setErrores] = useState(0)
  const [showCelebration, setShowCelebration] = useState(false)
  const [textMessage, setTextMessage] = useState('')
  const canastasCompletadas = useRef(0)

  const [canastas, SetCanastas] = useState([])
  const [caracteristicas, setCaracteristicas] = useState([])
  const nivel = useRef(1)

  const [estampillaAmarilla, setEstampillaAmarilla] = useState(0)
  const [estampillaAzul, setEstampillaAzul] = useState(0)
  const [estampillaMorada, setEstampillaMorada] = useState(0)
  const puntaje = estampillaAmarilla + estampillaAzul + estampillaMorada
  const [startedAt, setStartedAt] = useState(new Date().toISOString())
  const { getActivity } = useActivity()
  const {
    title,
    description: rawDescription,
    numberOfAttempts,
    _id: _idActivity,
  } = getActivity(PHASES.denomination, 3)
  const description = Array.isArray(rawDescription)
    ? rawDescription[0]
    : rawDescription
  const { submitProgress } = useProgress()

  useEffect(() => {
    mostrarMensaje(description, 5000)
    iniciarJuego()
  }, [])

  //region VOZ
  const mostrarMensaje = (mensaje, time) => {
    setTextMessage(mensaje)
    Speech.speak(mensaje, { language: 'es' })
    setTimeout(() => {
      setTextMessage('')
    }, time)
  }

  useEffect(() => {
    if (nivelSuperado) {
      const body = {
        _idActivity,
        approved: true,
        numberOfErrors: errores, // errores del intento actual
        startedAt,
        endedAt: new Date().toISOString(),
        score: puntaje, // estampillas: 1–3
      }
      console.warn(
        '🎉 Actividad denominación 3 completada. Enviando progreso:',
        body,
      )
      submitProgress(body)
      setShowCelebration(true)
    }
  }, [nivelSuperado])

  //region INICIAR
  const iniciarJuego = () => {
    canastasCompletadas.current = 0
    const canastas = obtenerCanastas()
    SetCanastas(canastas)
    const caracteristicas = obtenerCaracteristicas(canastas, 0, 20, 90, 70)
    setCaracteristicas(caracteristicas)
  }

  const obtenerCanastas = () => {
    let nCanastas = nivel.current == 1 ? 2 : 4
    let canastas = []
    let frutasDisponibles = [...listaDeFrutas]
    for (let i = 0; i < nCanastas; i++) {
      if (frutasDisponibles.length > 0) {
        let indexAleatorio = Math.floor(Math.random() * frutasDisponibles.length)
        let fruta = frutasDisponibles.splice(indexAleatorio, 1)[0]
        canastas.push({ ...fruta, caracteristicasAcertadas: 0 })
      }
    }
    return canastas
  }

  const obtenerCaracteristicas = (canastas, minX, minY, maxX, maxY) => {
    let caracteristicas = []
    let index = 0
    const centroX = (minX + maxX) / 2
    const centroY = (minY + maxY) / 2
    const radioX = (maxX - minX) / 2
    const radioY = (maxY - minY) / 2

    let totalCaracteristicas = canastas.reduce(
      (sum, canasta) => sum + canasta.caracteristicas.length,
      0,
    )
    let anguloIncremento = (2 * Math.PI) / totalCaracteristicas
    let anguloActual = 0

    for (let i = 0; i < canastas.length; i++) {
      canastas[i].caracteristicas.forEach(caracteristica => {
        const x = centroX + radioX * Math.cos(anguloActual)
        const y = centroY + radioY * Math.sin(anguloActual)

        caracteristicas.push({
          id: index,
          nombre: caracteristica.nombre,
          target: canastas[i].nombre,
          x: Math.round(x),
          y: Math.round(y),
          color: caracteristica.color,
        })
        index++
        anguloActual += anguloIncremento
      })
    }
    return caracteristicas
  }

  // region LOGICA JUEGO
  // En caso de acierto
  const handleDrop = (item, droppableId, id) => {
    let canastaCompleta = false

    const nuevoCaracteristicas = caracteristicas.filter(
      caracteristica => caracteristica.nombre !== item.nombre,
    )
    const nuevoCanastas = canastas.map(canasta => {
      if (canasta.nombre === item.target) {
        if (canasta.caracteristicasAcertadas + 1 == 3) canastaCompleta = true
        return {
          ...canasta,
          caracteristicasAcertadas: canasta.caracteristicasAcertadas + 1,
        }
      }
      return canasta
    })
    SetCanastas(nuevoCanastas)
    setCaracteristicas(nuevoCaracteristicas)
    if (canastaCompleta) {
      canastasCompletadas.current++

      if (canastasCompletadas.current === 2 && estampillaAmarilla === 0) {
        setEstampillaAmarilla(1)
      } else if (canastasCompletadas.current === 3 && estampillaAzul === 0) {
        setEstampillaAzul(1)
      } else if (
        canastasCompletadas.current === canastas.length &&
        estampillaMorada === 0
      ) {
        setEstampillaMorada(1)
      }

      // Si completo la ultima caracteristica se completa el nivel
      if (canastasCompletadas.current == canastas.length) {
        mostrarMensaje('¡Gracias por seleccionar todas las caracteristicas!', 2000)
        if (nivel.current == 1) {
          nivel.current++
          iniciarJuego()
        } else if (nivel.current == 2) {
          setTimeout(() => {
            setNivelSuperado(true)
          }, 2000)
        }
      }
    }
  }

  // En caso de fallo
  const handleDropFail = (item, droppableId, id) => {
    const nuevoErrores = errores + 1
    if (nuevoErrores >= numberOfAttempts) {
      const body = {
        _idActivity,
        approved: false,
        numberOfErrors: nuevoErrores,
        startedAt,
        endedAt: new Date().toISOString(),
        score: puntaje,
      }
      console.warn('❌ Intento fallido en denominación 3. Enviando progreso:', body)
      submitProgress(body)
      mostrarMensaje(
        'Selecciona la caracteristica adecuada y arrástralos al lugar correspondiente.',
        5000,
      )

      if (nivel.current === 2) {
        setErrores(0)
        setEstampillaAmarilla(0)
        setEstampillaAzul(0)
        setEstampillaMorada(0)
        nivel.current = 1
        iniciarJuego()
      } else if (nivel.current === 1) {
        setErrores(0)
        iniciarJuego()
      }
      return
    }
    if (nuevoErrores % 3 === 0) {
      mostrarMensaje('Selecciona la caracteristica correcta para esa fruta', 4000)
    }
    setErrores(nuevoErrores)
  }

  // region PANTALLA
  return (
    <ImageBackground source={imagenes.fondo} style={styles.container}>
      {showCelebration ? (
        <BlurView intensity={180} style={StyleSheet.absoluteFill}>
          <TouchableOpacity
            style={StyleSheet.absoluteFill}
            onPress={() => navigation.navigate(RP.denomination.four)}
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
            {textMessage && (
              <View style={styles.contenedorBocina}>
                <Image style={styles.bocina} source={imagenes.bocina} />
                <Text style={styles.bocinaText}>{textMessage}</Text>
              </View>
            )}
            <DragDropContextProvider style={styles.contenedorActividad}>
              <ImageBackground
                style={styles.contenedorCaracteristicas}
                source={imagenes.mesa}
                resizeMode='cover'
              >
                {caracteristicas.map(caracteristica => (
                  <Draggable
                    key={caracteristica.id}
                    id={caracteristica.id}
                    item={caracteristica}
                    targetId={caracteristica.target}
                    style={[
                      styles.caracteristicasDragZone,
                      { top: `${caracteristica.y}%` },
                      { left: `${caracteristica.x}%` },
                      {
                        backgroundColor: caracteristica.color,
                      },
                    ]}
                    onDrop={handleDrop}
                    onDropFail={handleDropFail}
                  >
                    <Text style={styles.caracteristicas}>
                      {caracteristica.nombre}
                    </Text>
                  </Draggable>
                ))}
              </ImageBackground>

              {/* Contenedor de bolsas */}
              <View style={styles.contenedorCanastas}>
                {canastas.map(canasta => (
                  <Droppable
                    key={canasta.id}
                    id={canasta.id}
                    droppableId={canasta.nombre}
                    style={styles.canastaDropZone}
                  >
                    {canasta.caracteristicasAcertadas == 3 ? (
                      <View style={styles.canastaFondo}>
                        <Image
                          style={{
                            height: '90%',
                            width: '90%',
                            resizeMode: 'stretch',
                          }}
                          source={imagenes.canasta}
                        />
                        <Image
                          style={styles.canastaFrutaPila}
                          source={canasta.imagen[1]}
                        />
                      </View>
                    ) : (
                      <Animatable.View
                        {...animaciones.pulso}
                        style={styles.canastaFondo}
                      >
                        <Image
                          style={{
                            height: '100%',
                            width: '100%',
                            resizeMode: 'stretch',
                          }}
                          source={imagenes.canasta}
                        />
                        <Image
                          style={styles.canastaFruta}
                          source={canasta.imagen[0]}
                        />
                      </Animatable.View>
                    )}
                  </Droppable>
                ))}
              </View>
              <TouchableOpacity
                style={styles.bocinaImg}
                onPress={() => mostrarMensaje(description, 5000)}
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
                    navigation.navigate(RP.denomination.four)
                  }}
                >
                  <View>
                    <Text style={[styles.txtpuntaje]}>PUNTAJE</Text>
                  </View>
                </TouchableOpacity>
              </View>
              <View style={styles.viewScore}>
                <Text style={{ fontSize: 40 }}>{puntaje}</Text>
              </View>
              {[
                {
                  color: 'Amarilla',
                  estampillas: estampillaAmarilla,
                },
                { color: 'Azul', estampillas: estampillaAzul },
                { color: 'Morada', estampillas: estampillaMorada },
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

export default Act3D
