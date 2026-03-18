import { useRef, useState, useEffect } from 'react'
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

// Libros
const librosInitialList = [
  {
    target: 'animales',
    imagen: imagenes.libroAnimales,
    imagen2: imagenes.libroAnimales2,
  },
  {
    target: 'deportes',
    imagen: imagenes.libroDeportes,
    imagen2: imagenes.libroDeportes2,
  },
  {
    target: 'musica',
    imagen: imagenes.libroMusica,
    imagen2: imagenes.libroMusica2,
  },
  {
    target: 'moda',
    imagen: imagenes.libroModa,
    imagen2: imagenes.libroModa2,
  },
  {
    target: 'cine',
    imagen: imagenes.libroCine,
    imagen2: imagenes.libroCine2,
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
const Act4C = ({ navigation }) => {
  const [nivelSuperado, setNivelSuperado] = useState(false)
  const [puntaje, setPuntaje] = useState(0)
  const [errores, setErrores] = useState(0)
  const [pila1, setPila1] = useState(librosInitialList)
  const [pila2, setPila2] = useState(librosInitialList)
  const [showCelebration, setShowCelebration] = useState(false)
  const [textMessage, setTextMessage] = useState('')
  const categorias = useRef([
    { id: 0, nombre: 'animales', count: 0 },
    { id: 1, nombre: 'deportes', count: 0 },
    { id: 2, nombre: 'musica', count: 0 },
    { id: 3, nombre: 'moda', count: 0 },
    { id: 4, nombre: 'cine', count: 0 },
  ])
  const [estampillasAmarillas, setEstampillasAmarillas] = useState(0)
  const [estampillasAzules, setEstampillasAzules] = useState(0)
  const [estampillasMoradas, setEstampillasMoradas] = useState(0)
  const categoriasCompletas = useRef(0)
  const [startedAt, setStartedAt] = useState(new Date().toISOString())
  const { getActivity } = useActivity()
  const {
    title,
    description: rawDescription,
    numberOfAttempts,
    _id: _idActivity,
  } = getActivity(PHASES.classification, 4)
  const { submitProgress } = useProgress()
  const description = Array.isArray(rawDescription)
    ? rawDescription[0]
    : rawDescription

  useEffect(() => {
    mostrarMensaje('Coloca las revistas en el revistero que corresponda.', 5000)
  }, [])

  //region VOZ
  const mostrarMensaje = (mensaje, time) => {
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
    if (nivelSuperado) {
      setPila1([])
      setPila2([])
      setShowCelebration(true)
    } else {
      iniciarJuego()
    }
  }, [nivelSuperado])

  //region INICIAR
  const obtenerLibros = listaId => {
    let idCounter = 0
    let variacionEjeY = -20

    const newArray = [...librosInitialList]
    newArray.sort(() => Math.random() - 0.5)

    return newArray.map(libro => {
      const libroConfig = {
        ...libro,
        id: idCounter++,
        y: variacionEjeY,
        listaId: listaId,
        x: Math.random() * (24 - 1) + 1,
        target: libro.target,
      }

      variacionEjeY += 11
      return libroConfig
    })
  }

  const iniciarJuego = () => {
    setErrores(0)
    setPuntaje(0)
    setEstampillasAmarillas(0)
    setEstampillasAzules(0)
    setEstampillasMoradas(0)
    categoriasCompletas.current = 0
    categorias.current = [
      { id: 0, nombre: 'animales', count: 0 },
      { id: 1, nombre: 'deportes', count: 0 },
      { id: 2, nombre: 'musica', count: 0 },
      { id: 3, nombre: 'moda', count: 0 },
      { id: 4, nombre: 'cine', count: 0 },
    ]
    const arrayListPila1 = obtenerLibros(1)
    const arrayListPila2 = obtenerLibros(2)
    setPila1(arrayListPila1.slice(0, 5))
    setPila2(arrayListPila2.slice(0, 5))
  }

  // region LOGICA JUEGO
  const handleDrop = (item, droppableId, id) => {
    //caso exito
    let newPila = []
    if (item.listaId === 1) newPila = pila1.filter(libro => libro.id !== item.id)
    if (item.listaId === 2) newPila = pila2.filter(libro => libro.id !== item.id)
    let categoriaCompletada = false
    const newCategorias = categorias.current.map(categoria => {
      if (categoria.nombre === item.target) {
        if (categoria.count < 2) {
          const nuevoCount = categoria.count + 1
          if (nuevoCount === 2) {
            categoriaCompletada = true
          }
          return { ...categoria, count: nuevoCount }
        }
      }
      return categoria
    })
    if (categoriaCompletada) {
      categoriasCompletas.current++
      // Asignar estampillas dependiendo del número de categorias completadas
      if (categoriasCompletas.current === 2) {
        console.log('Asignando estampilla amarilla')
        setEstampillasAmarillas(1)
        setPuntaje(prev => prev + 1)
      } else if (categoriasCompletas.current === 4) {
        console.log('Asignando estampilla azul')
        setEstampillasAzules(1)
        setPuntaje(prev => prev + 1)
      } else if (categoriasCompletas.current === 5) {
        console.log('Asignando estampilla morada')
        setEstampillasMoradas(1)
        setPuntaje(prev => prev + 1)
      }
    }
    // si todas las categorias estan completas
    if (categoriasCompletas.current === categorias.current.length) {
      const finalScore = 3
      const body = {
        _idActivity,
        approved: true,
        numberOfErrors: errores,
        startedAt,
        endedAt: new Date().toISOString(),
        score: finalScore,
      }
      console.warn('🎉 Actividad completada. Enviando progreso:', body)
      submitProgress(body)
      setNivelSuperado(true)
      mostrarMensaje('Excelente, muy bien hecho!', 2000)
    } else {
      if (item.listaId === 1) {
        setPila1(newPila)
      }
      if (item.listaId === 2) {
        setPila2(newPila)
      }
      categorias.current = newCategorias
    }
  }

  // En caso de fallo
  const handleDropFail = (item, droppableId, id) => {
    const newErrorCount = errores + 1
    setErrores(newErrorCount)
    if (newErrorCount >= numberOfAttempts) {
      const body = {
        _idActivity,
        approved: false,
        numberOfErrors: newErrorCount,
        startedAt,
        endedAt: new Date().toISOString(),
        score: puntaje,
      }
      console.warn('❌ Fallaste. Enviando datos:', body)
      submitProgress(body)

      setStartedAt(new Date().toISOString())
      iniciarJuego()
      mostrarMensaje('Coloca las revistas en el revistero que corresponda.', 5000)
      return
    }
    return
  }

  // region PANTALLA
  return (
    <ImageBackground source={imagenes.fondo} style={styles.container}>
      {showCelebration ? (
        <BlurView intensity={180} style={StyleSheet.absoluteFill}>
          <TouchableOpacity
            style={StyleSheet.absoluteFill}
            onPress={() => navigation.navigate(RP.classification.five.one)}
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
            <StatusBar hidden={true} />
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
            <DragDropContextProvider style={styles.contenedorActividad}>
              {/* Contenedor de los libros */}

              <ImageBackground
                style={styles.contenedorLibros}
                source={imagenes.fondoEscena}
                resizeMode='stretch'
              >
                <View
                  style={{
                    width: 100,
                    height: '100%',
                    position: 'relative',
                  }}
                >
                  {/* categoria de cine */}
                  <Droppable
                    key={1}
                    id={'cine'}
                    droppableId={'cine'}
                    style={{
                      ...styles.categoriasDropZone,
                      bottom: 10,
                      left: 140,
                      backGroundColor: '#FF0000',
                    }}
                  >
                    <Image style={styles.categoriasImagen} source={imagenes.cine} />
                  </Droppable>
                  {/* categoria de animales */}
                  <Droppable
                    key={2}
                    id={'animales'}
                    droppableId={'animales'}
                    style={{ ...styles.categoriasDropZone, bottom: 10, left: 240 }}
                  >
                    <Image
                      style={styles.categoriasImagen}
                      source={imagenes.animales}
                    />
                  </Droppable>
                  {/* categoria de musica */}
                  <Droppable
                    key={3}
                    id={'musica'}
                    droppableId={'musica'}
                    style={{ ...styles.categoriasDropZone, bottom: 10, left: 340 }}
                  >
                    <Image
                      style={styles.categoriasImagen}
                      source={imagenes.musica}
                    />
                  </Droppable>
                  {/* categoria de deportes */}
                  <Droppable
                    key={4}
                    id={'deportes'}
                    droppableId={'deportes'}
                    style={{ ...styles.categoriasDropZone, bottom: 100, left: 200 }}
                  >
                    <Image
                      style={styles.categoriasImagen}
                      source={imagenes.deportes}
                    />
                  </Droppable>
                  {/* categoria de moda */}
                  <Droppable
                    key={5}
                    id={'moda'}
                    droppableId={'moda'}
                    style={{ ...styles.categoriasDropZone, bottom: 100, left: 300 }}
                  >
                    <Image style={styles.categoriasImagen} source={imagenes.moda} />
                  </Droppable>
                  {pila1.map((libro, index) => {
                    if (index === pila1.length - 1) {
                      return (
                        <Draggable
                          key={`${libro.id}-${index}`}
                          id={index}
                          item={libro}
                          targetId={libro.target}
                          style={[
                            styles.librosDragZone,
                            {
                              position: 'absolute',
                              bottom: libro.y + 70,
                              left: libro.x,
                            },
                          ]}
                          onDrop={handleDrop}
                          onDropFail={handleDropFail}
                        >
                          <Animatable.View
                            {...animaciones.pulso}
                            style={styles.categoriasImagen}
                          >
                            <Animatable.Image
                              animation={{
                                0: {
                                  transform: [
                                    { rotate: '0deg' },
                                    { translateX: 0 },
                                    { translateY: 70 },
                                    { scale: 1 },
                                  ],
                                },
                                1: {
                                  transform: [
                                    { rotate: '90deg' },
                                    { translateX: 0 },
                                    { translateY: 0 },
                                    { scale: 1.6 },
                                  ],
                                },
                              }}
                              duration={1000}
                              easing='ease-out'
                              iterationCount={1}
                              style={styles.libros}
                              source={libro.imagen2}
                            />
                          </Animatable.View>
                        </Draggable>
                      )
                    } else {
                      return (
                        <View
                          key={`${libro.id}-${index}`}
                          style={[
                            styles.librosDragZone,
                            {
                              position: 'absolute',
                              bottom: libro.y,
                              left: libro.x || 0,
                            },
                          ]}
                        >
                          <Image style={styles.libros} source={libro.imagen} />
                        </View>
                      )
                    }
                  })}
                </View>
                <View
                  style={{
                    width: 110,
                    height: '100%',
                    position: 'relative',
                    marginRight: 20,
                  }}
                >
                  {pila2.map((libro, index) => {
                    if (index === pila2.length - 1) {
                      return (
                        <Draggable
                          key={`${libro.id}-${index}`}
                          id={index}
                          item={libro}
                          targetId={libro.target}
                          style={[
                            styles.librosDragZone,
                            {
                              position: 'absolute',
                              bottom: libro.y + 70,
                              left: libro.x,
                            },
                          ]}
                          onDrop={handleDrop}
                          onDropFail={handleDropFail}
                        >
                          <Animatable.View
                            {...animaciones.pulso}
                            style={styles.categoriasImagen}
                          >
                            <Animatable.Image
                              animation={{
                                0: {
                                  transform: [
                                    { rotate: '0deg' },
                                    { translateX: 0 },
                                    { translateY: 70 },
                                    { scale: 1 },
                                  ],
                                },
                                1: {
                                  transform: [
                                    { rotate: '90deg' },
                                    { translateX: 0 },
                                    { translateY: 0 },
                                    { scale: 1.6 },
                                  ],
                                },
                              }}
                              duration={1000}
                              easing='ease-out'
                              iterationCount={1}
                              style={styles.libros}
                              source={libro.imagen2}
                            />
                          </Animatable.View>
                        </Draggable>
                      )
                    } else {
                      return (
                        <View
                          key={`${libro.id}-${index}`}
                          style={[
                            styles.librosDragZone,
                            {
                              position: 'absolute',
                              bottom: libro.y,
                              left: libro.x || 0,
                            },
                          ]}
                        >
                          <Image style={styles.libros} source={libro.imagen} />
                        </View>
                      )
                    }
                  })}
                </View>
              </ImageBackground>
              <TouchableOpacity
                style={styles.bocinaImg}
                onPress={() => mostrarMensaje(description, 2000)}
              >
                <Animatable.Image
                  {...animaciones.bocina}
                  style={styles.bocinaImg}
                  source={require('../../../../assets/bocina3.png')}
                />
              </TouchableOpacity>
            </DragDropContextProvider>

            {/* Puntuación */}
            <BlurView intensity={200} style={styles.blurPuntaje}>
              <View>
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate(RP.classification.five.one)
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
                errorText={`${errores}/${numberOfAttempts}`}
              />
            </BlurView>
          </View>
        </>
      )}
    </ImageBackground>
  )
}

export default Act4C
