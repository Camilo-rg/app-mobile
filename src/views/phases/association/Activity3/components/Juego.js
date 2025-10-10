import { memo, useCallback, useEffect, useRef, useState } from 'react'
import { ImageBackground, Text, View } from 'react-native'
import * as Animatable from 'react-native-animatable'
import { DragDropContextProvider, Draggable, Droppable } from './dragAndDrope'
import { animacion_categorias, animaciones, imagenes } from './assets'
import styles from './styles'
import LottieView from 'lottie-react-native'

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

const MENSAJE_INICIAL = 'Arrastra imágenes a la categoría correspondiente'
const MENSAJE_INICIAL_2 = 'Arrastra las imágenes al recuadro pequeño'
const MENSAJE_COMPLETADO = '¡Bien hecho!'
const MAX_ERRORES = 3

const CategoriaDroppable = memo(({ categoria, animacion, estilo }) => {
  console.log('Render categoria:', categoria, imagenes[`${categoria}1`])
  return (
    <Droppable key={categoria} id={categoria} droppableId={categoria} style={estilo}>
      <Animatable.Image
        {...(animacion === categoria ? animaciones.resaltar : {})}
        source={imagenes[`${categoria}1`]}
        style={{ width: '100%', height: '100%', resizeMode: 'contain' }}
      />
      {animacion === categoria && (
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
        />
      )}
    </Droppable>
  )
})

CategoriaDroppable.displayName = 'CategoriaDroppable'

const Juego = props => {
  const [nivel, setNivel] = useState(0)
  const [objetosLista, setObjetosLista] = useState([])
  const [animacion, setAnimacion] = useState('')
  const [errores, setErrores] = useState(0)
  const [resetKey, setResetKey] = useState(0)
  const filas = useRef(0)
  const columnas = useRef(0)

  const isInitializedRef = useRef(false)
  const processingItemsRef = useRef(new Set())
  const [dropZonesReady, setDropZonesReady] = useState(false)

  // ✅ CAMBIO: Ref para almacenar callbacks y evitar dependencias
  const propsRef = useRef(props)

  useEffect(() => {
    propsRef.current = props
  }, [props])

  // ✅ CAMBIO CRÍTICO: Inicialización sin llamar mostrarMensaje desde aquí
  useEffect(() => {
    if (isInitializedRef.current) return
    console.log('inicializacion unica Juego')
    isInitializedRef.current = true
    iniciarJuego()

    // ✅ Esperar a que las zonas estén listas antes de permitir drag
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setDropZonesReady(true)
      })
    })
  }, [])

  // ✅ CAMBIO: Effect separado para mensajes iniciales
  useEffect(() => {
    if (!dropZonesReady) return

    const timer1 = setTimeout(() => {
      propsRef.current.mostrarMensaje(MENSAJE_INICIAL, 2000)
    }, 300)

    const timer2 = setTimeout(() => {
      propsRef.current.mostrarMensaje(MENSAJE_INICIAL_2, 2000)
    }, 2800)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [dropZonesReady])

  useEffect(() => {
    if (nivel > 2) {
      propsRef.current.setNivelSuperados()
    } else if (nivel > 0) {
      iniciarJuego()
    }
  }, [nivel])

  const handleMaxErrors = useCallback(() => {
    if (nivel > 0) {
      const previousLevel = nivel - 1
      setNivel(previousLevel)

      if (nivel === 2) {
        console.log('Perdiste la morada')
      } else if (nivel === 1) {
        console.log('Perdiste la azul')
      }
      console.log(`Retrocede de nivel ${previousLevel}`)
    } else {
      console.log('Intenta de nuevo / reiniciando nivel')
    }
    setErrores(0)
    setResetKey(prev => prev + 1)
  }, [nivel])

  const handleDropSuccess = useCallback(
    (item, droppableId) => {
      if (processingItemsRef.current.has(item.nombre)) {
        console.log('Item ya en proceso:', item.nombre)
        return
      }

      console.log('Drop exitoso:', item.nombre, '->', droppableId)
      processingItemsRef.current.add(item.nombre)

      // ✅ CAMBIO: Usar propsRef para evitar dependencias
      propsRef.current.aumentarPuntaje()
      setAnimacion(droppableId)

      setObjetosLista(prevLista => {
        const newItems = prevLista.filter(i => i.nombre !== item.nombre)

        // Liberar el item inmediatamente
        processingItemsRef.current.delete(item.nombre)

        if (newItems.length === 0) {
          propsRef.current.mostrarMensaje(MENSAJE_COMPLETADO, 2000)
          if (nivel === 0) propsRef.current.aumentarEstampillasAmarillas()
          else if (nivel === 1) propsRef.current.aumentarEstampillasAzules()
          else if (nivel === 2) propsRef.current.aumentarEstampillasMoradas()

          setTimeout(() => {
            setNivel(prevNivel => prevNivel + 1)
          }, 1000)
        }

        return newItems
      })

      // ✅ CAMBIO CRÍTICO: Limpiar animación después de un tiempo corto
      setTimeout(() => {
        setAnimacion('')
      }, 800)
    },
    [nivel]
  )

  const handleFailedDrop = useCallback(
    item => {
      if (processingItemsRef.current.has(item.nombre)) {
        console.log('Ignorando error en item en proceso:', item.nombre)
        return
      }

      console.log('drop fallido:', item.nombre)
      propsRef.current.aumentarErrores()
      setErrores(prev => {
        const newErrores = prev + 1
        console.log(`Error ${newErrores}/${MAX_ERRORES}`)

        if (newErrores >= MAX_ERRORES) {
          setTimeout(() => handleMaxErrors(), 100)
        }
        return newErrores
      })
    },
    [handleMaxErrors]
  )

  const handleDropWrapper = useCallback(
    (item, droppableId, dropZoneId, finalX, finalY) => {
      if (droppableId === item.categoria) {
        handleDropSuccess(item, droppableId)
      } else {
        handleFailedDrop(item)
      }
    },
    [handleDropSuccess, handleFailedDrop]
  )

  const iniciarJuego = useCallback(() => {
    console.log('Iniciando juego nivel:', nivel)
    setDropZonesReady(false)

    if (nivel === 0) {
      filas.current = 2
      columnas.current = 2
    } else if (nivel === 1) {
      filas.current = 3
      columnas.current = 3
    } else if (nivel === 2) {
      filas.current = 4
      columnas.current = 4
    }

    const objetos = obtenerObjetos(objetosListaInicial)
    const objetosAleatorizados = aleatorizarObjetos(objetos)
    const objetosConPosiciones = llenarCordenadas(objetosAleatorizados)
    setObjetosLista(objetosConPosiciones)

    processingItemsRef.current.clear()

    if (nivel > 0) {
      setTimeout(() => {
        setDropZonesReady(true)
      }, 200)
    }
  }, [nivel])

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

  const obtenerObjetos = objetosPorCategoria => {
    const total = filas.current * columnas.current
    const categorias = Object.keys(objetosPorCategoria)
    const cantidadCategorias = categorias.length
    const resultado = []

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

  return (
    <DragDropContextProvider style={{ height: '100%', width: '100%' }}>
      <ImageBackground style={styles.juego} resizeMode='cover'>
        <View
          style={{
            flex: 0.4,
            justifyContent: 'space-around',
            alignItems: 'center',
            borderStyle: 'dashed',
          }}
        >
          <Text style={styles.txtCategoria}>Categorias</Text>
          <View style={styles.categoriasContainer}>
            <CategoriaDroppable
              categoria='numeros'
              animacion={animacion}
              estilo={{ ...styles.categoria, left: '5%', top: '5%' }}
            />
            <CategoriaDroppable
              categoria='vehiculos'
              animacion={animacion}
              estilo={{ ...styles.categoria, left: '55%', top: '5%' }}
            />
            <CategoriaDroppable
              categoria='caras'
              animacion={animacion}
              estilo={{ ...styles.categoria, left: '30%', top: '35%' }}
            />
            <CategoriaDroppable
              categoria='lugares'
              animacion={animacion}
              estilo={{ ...styles.categoria, left: '5%', bottom: '5%' }}
            />
            <CategoriaDroppable
              categoria='sentidos'
              animacion={animacion}
              estilo={{ ...styles.categoria, left: '55%', bottom: '5%' }}
            />
          </View>
        </View>

        <View style={styles.objetosContainer}>
          {dropZonesReady &&
            objetosLista.map(item => (
              <Draggable
                key={`${item.nombre}-${resetKey}`}
                item={{ nombre: item.nombre, categoria: item.categoria }}
                targetId={item.categoria}
                onDrop={handleDropWrapper}
                onDropFail={handleFailedDrop}
                style={{
                  resizeMode: 'contain',
                  position: 'absolute',
                  left: `${item.cordX}%`,
                  top: `${item.cordY}%`,
                  width: `20%`,
                  height: `20%`,
                  zIndex: 1,
                }}
              >
                <Animatable.Image
                  {...animaciones.pulso}
                  source={item.imagen}
                  style={{
                    width: '100%',
                    height: '100%',
                    resizeMode: 'contain',
                    borderWidth: 1,
                  }}
                />
              </Draggable>
            ))}
        </View>
      </ImageBackground>
    </DragDropContextProvider>
  )
}

export default memo(Juego)
