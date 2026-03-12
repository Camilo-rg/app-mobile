import { useEffect, useRef, useState } from 'react'
import { Image, ImageBackground, Text, TouchableOpacity, View } from 'react-native'
import * as Animatable from 'react-native-animatable'
import { DragDropContextProvider, Draggable, Droppable } from './dragAndDrope'
import { animacion_categorias, animaciones, imagenes } from './assets'
import styles from './styles'
import LottieView from 'lottie-react-native'
import * as Speech from 'expo-speech'

const CANDY = {
  pink: '#FF6EB4',
  purple: '#C084FC',
  sky: '#6EC6FF',
  yellow: '#FFD93D',
  mint: '#6BFFB8',
  bg: '#FFF0F7',
}

const CATEGORIA_COLOR = {
  numeros: CANDY.sky,
  vehiculos: CANDY.yellow,
  caras: CANDY.pink,
  lugares: CANDY.mint,
  sentidos: CANDY.purple,
}
// Elementos y sus categorias
const objetosListaInicial = {
  numeros: [
    { nombre: 'numero1', imagen: imagenes.numero1 },
    { nombre: 'numero2', imagen: imagenes.numero2 },
    { nombre: 'numero3', imagen: imagenes.numero3 },
    { nombre: 'numero4', imagen: imagenes.numero4 },
  ],
  caras: [
    { nombre: 'cara1', imagen: imagenes.cara1 },
    { nombre: 'cara2', imagen: imagenes.cara2 },
    { nombre: 'cara3', imagen: imagenes.cara3 },
    { nombre: 'cara4', imagen: imagenes.cara4 },
  ],
  vehiculos: [
    { nombre: 'vehiculo1', imagen: imagenes.vehiculo1 },
    { nombre: 'vehiculo2', imagen: imagenes.vehiculo2 },
    { nombre: 'vehiculo3', imagen: imagenes.vehiculo3 },
    { nombre: 'vehiculo4', imagen: imagenes.vehiculo4 },
  ],
  lugares: [
    { nombre: 'lugar1', imagen: imagenes.lugar1 },
    { nombre: 'lugar2', imagen: imagenes.lugar2 },
    { nombre: 'lugar3', imagen: imagenes.lugar3 },
    { nombre: 'lugar4', imagen: imagenes.lugar4 },
  ],
  sentidos: [
    { nombre: 'sentido1', imagen: imagenes.sentido1 },
    { nombre: 'sentido2', imagen: imagenes.sentido2 },
    { nombre: 'sentido3', imagen: imagenes.sentido3 },
    { nombre: 'sentido4', imagen: imagenes.sentido4 },
  ],
}

const MENSAJE_INICIAL =
  'Arrastra las imágenes sueltas a la categoría a la que corresponden'
const MENSAJE_INICIAL_2 =
  'Arrastra las imágenes del recuadro grande al recuadro pequeño'
const MENSAJE_COMPLETADO = '¡Bien hecho!'

const Juego = props => {
  //const [nivel, setNivel] = useState(0)
  const [objetosLista, setObjetosLista] = useState([])
  const [animacion, setAnimacion] = useState('')
  const [itemsVisibles, setItemsVisibles] = useState([])
  const filas = useRef(0)
  const columnas = useRef(0)

  useEffect(() => {
    iniciarJuego()
    const timer1 = setTimeout(() => {
      props.mostrarMensaje(MENSAJE_INICIAL, 4000)
    }, 300)
    const timer2 = setTimeout(() => {
      props.mostrarMensaje(MENSAJE_INICIAL_2, 3500)
    }, 4500)
    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      Speech.stop()
    }
  }, [])

  useEffect(() => {
    if (props.nivelActual > 2) {
      props.setNivelSuperado()
    } else {
      iniciarJuego()
    }
  }, [props.nivelActual])

  const nivelCargadoRef = useRef(-1)

  useEffect(() => {
    if (nivelCargadoRef.current === props.nivelActual) return
    if (objetosLista.length === 0) return
    nivelCargadoRef.current = props.nivelActual
    setItemsVisibles([])

    objetosLista.forEach((item, index) => {
      setTimeout(() => {
        setItemsVisibles(prev => [...prev, item.nombre])
      }, index * 80)
    })
  }, [objetosLista])

  const iniciarJuego = () => {
    if (props.nivelActual === 0) {
      filas.current = 2
      columnas.current = 2
    } else if (props.nivelActual === 1) {
      filas.current = 3
      columnas.current = 3
    } else if (props.nivelActual === 2) {
      filas.current = 4
      columnas.current = 4
    }

    const objetos = obtenerObjetos(objetosListaInicial)
    const objetosAleatorizados = aleatorizarObjetos(objetos)
    const objetosConPosiciones = llenarCordenadas(objetosAleatorizados)
    setObjetosLista(objetosConPosiciones)
  }

  const llenarCordenadas = objetos => {
    for (let i = 0; i < filas.current; i++) {
      for (let j = 0; j < columnas.current; j++) {
        const indice = i * columnas.current + j
        objetos[indice].cordX =
          j * (100 / columnas.current) + (100 / filas.current - 20) / 2
        objetos[indice].cordY =
          i * (100 / filas.current) + (100 / columnas.current - 20) / 2
      }
    }
    return objetos
  }

  const aleatorizarObjetos = objetos => {
    const objetosCopia = [...objetos]
    for (let i = 0; i < objetos.length; i++) {
      const indice = Math.floor(Math.random() * objetos.length)
      const objeto = objetosCopia[indice]
      objetosCopia[indice] = objetosCopia[i]
      objetosCopia[i] = objeto
    }
    return objetosCopia
  }

  // Funcion que dada un numero n de objetos los obtiene aleatoriamente de cada categoria de forma equitativa
  const obtenerObjetos = objetosPorCategoria => {
    const total = filas.current * columnas.current
    const categorias = Object.keys(objetosPorCategoria)
    const cantidadCategorias = categorias.length
    const resultado = []

    // Mezclar aleatoriamente los objetos de cada categoría
    const objetosMezclados = categorias.map(cat => {
      const copia = [...objetosPorCategoria[cat]]
      for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[copia[i], copia[j]] = [copia[j], copia[i]]
      }
      return copia
    })

    let conteoPorCategoria = Array(cantidadCategorias).fill(0)
    let indiceCategoria = 0

    for (let i = 0; i < total; i++) {
      let intentos = 0
      while (
        conteoPorCategoria[indiceCategoria] >=
        objetosMezclados[indiceCategoria].length
      ) {
        indiceCategoria = (indiceCategoria + 1) % cantidadCategorias
        if (++intentos > cantidadCategorias) return resultado
      }

      resultado.push({
        ...objetosMezclados[indiceCategoria][conteoPorCategoria[indiceCategoria]],
        categoria: categorias[indiceCategoria],
      })
      conteoPorCategoria[indiceCategoria]++
      indiceCategoria = (indiceCategoria + 1) % cantidadCategorias
    }

    return resultado
  }

  const handleDropFail = (item, droppableId) => {
    props.aumentarErrores()
  }

  const handleDrop = (item, droppableId) => {
    setAnimacion(droppableId)
    const newItems = objetosLista.filter(i => i.nombre !== item.nombre)

    if (newItems.length === 0) {
      props.mostrarMensaje(MENSAJE_COMPLETADO, 2000)
      props.aumentarPuntaje()
      if (props.nivelActual === 0) props.aumentarEstampillasAmarillas()
      else if (props.nivelActual === 1) props.aumentarEstampillasAzules()
      else if (props.nivelActual === 2) props.aumentarEstampillasMoradas()
      setTimeout(() => {
        if (props.nivelActual === 2) {
          console.warn('🎉 Último nivel completado!')
          props.onGameCompleted()
        }
        props.setNivelActual(props.nivelActual + 1)
      }, 1500)
    }
    setObjetosLista(newItems)
  }

  const renderDroppable = (id, source, posStyle) => (
    <Droppable
      key={id}
      id={id}
      droppableId={id}
      style={{
        ...styles.categoria,
        ...posStyle,
        // ── NUEVO: borde candy por categoría ──────────────────
        borderWidth: 3,
        borderColor: CATEGORIA_COLOR[id] ?? CANDY.pink,
        shadowColor: CATEGORIA_COLOR[id] ?? CANDY.pink,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
        elevation: 6,
      }}
    >
      <Animatable.Image
        {...(animacion === id ? animaciones.resaltar : {})}
        source={source}
        style={{ width: '100%', height: '100%', resizeMode: 'contain' }}
      />
      {animacion === id && (
        <LottieView
          source={animacion_categorias}
          autoPlay
          loop={false}
          style={{
            width: '200%',
            height: '200%',
            position: 'absolute',
            left: '-50%',
            top: '-50%',
            zIndex: -1,
          }}
          onAnimationFinish={() => setAnimacion('')}
        />
      )}
    </Droppable>
  )

  return (
    <DragDropContextProvider style={{ height: '100%', width: '100%' }}>
      <ImageBackground
        source={imagenes.fondoEscena}
        style={styles.juego}
        resizeMode='cover'
        imageStyle={{ opacity: 0.35 }}
      >
        <View style={styles.fondoOverlay} pointerEvents='none' />
        <View
          style={{
            flex: 0.4,
            justifyContent: 'space-around',
            alignItems: 'center',
          }}
        >
          <Text style={styles.txtCategoria}>Categorias</Text>
          <TouchableOpacity
            onPress={() => props.mostrarMensaje(MENSAJE_INICIAL_2, 3500)}
            disabled={props.isSpeaking}
          >
            <Image
              source={require('../../../../../assets/bocina.png')}
              style={[styles.imageBocina, { opacity: props.isSpeaking ? 0.35 : 1 }]}
            />
          </TouchableOpacity>
          <View style={styles.categoriasContainer}>
            {renderDroppable('numeros', imagenes.numero1, { left: '5%', top: '5%' })}
            {renderDroppable('vehiculos', imagenes.vehiculo1, {
              left: '55%',
              top: '5%',
            })}
            {renderDroppable('caras', imagenes.cara1, { left: '30%', top: '35%' })}
            {renderDroppable('lugares', imagenes.lugar1, {
              left: '5%',
              bottom: '5%',
            })}
            {renderDroppable('sentidos', imagenes.sentido1, {
              left: '55%',
              bottom: '5%',
            })}
          </View>
        </View>
        <View style={styles.objetosContainer}>
          {objetosLista.map(item => {
            const visible = itemsVisibles.includes(item.nombre)
            return (
              <Draggable
                key={item.nombre}
                item={{ nombre: item.nombre }}
                targetId={item.categoria}
                onDrop={handleDrop}
                onDropFail={handleDropFail}
                style={{
                  resizeMode: 'contain',
                  position: 'absolute',
                  left: `${item.cordX}%`,
                  top: `${item.cordY}%`,
                  width: '20%',
                  height: '20%',
                  zIndex: 1,
                }}
              >
                {/* ── NUEVO: entrada animada + sombra candy ── */}
                <Animatable.View
                  animation={visible ? 'bounceIn' : undefined}
                  duration={500}
                  useNativeDriver
                  style={[
                    styles.draggableCard,
                    {
                      // borde del color de su categoría
                      borderColor: CATEGORIA_COLOR[item.categoria] ?? CANDY.pink,
                      shadowColor: CATEGORIA_COLOR[item.categoria] ?? CANDY.pink,
                    },
                  ]}
                >
                  <Animatable.Image
                    {...animaciones.pulso}
                    source={item.imagen}
                    style={{ width: '85%', height: '85%', resizeMode: 'contain' }}
                  />
                </Animatable.View>
              </Draggable>
            )
          })}
        </View>
      </ImageBackground>
    </DragDropContextProvider>
  )
}

export default Juego
