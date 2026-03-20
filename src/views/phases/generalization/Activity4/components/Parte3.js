import { useCallback, useEffect, useState } from 'react'
import { Image, ImageBackground, TouchableOpacity, View } from 'react-native'
import * as Animatable from 'react-native-animatable'
import { DragDropContextProvider, Draggable, Droppable } from './dragAndDrope'
import { animaciones, imagenes } from './assets'
import styles from './styles'

// Lista de basura
const basura = [
  { nombre: 'basura1', imagen: imagenes.basura1, cordX: 25, cordY: 45 },
  { nombre: 'basura2', imagen: imagenes.basura2, cordX: 60, cordY: 60 },
  { nombre: 'basura3', imagen: imagenes.basura3, cordX: 35, cordY: 55 },
  { nombre: 'basura4', imagen: imagenes.basura4, cordX: 55, cordY: 80 },
  { nombre: 'basura5', imagen: imagenes.basura5, cordX: 50, cordY: 45 },
  { nombre: 'basura6', imagen: imagenes.basura6, cordX: 35, cordY: 80 },
]

const MENSAJE_INICIAL = 'Ayuda a Paula y Jesús a limpiar la pista para poder patinar'
const MENSAJE_INICIAL_2 = 'Arrastra la basura hacia la caneca'
const MENSAJE_COMPLETADO = '¡Bien hecho!'

const Parte3 = props => {
  const [basuraItems, setBasuraItems] = useState(basura)

  useEffect(() => {
    props.mostrarMensaje(MENSAJE_INICIAL, 4000)
    setTimeout(() => {
      props.mostrarMensaje(MENSAJE_INICIAL_2, 3500)
    }, 4100)
  }, [])

  const handleDrop = useCallback(
    (item, droppableId) => {
      setBasuraItems(prev => {
        const nuevosItems = prev.filter(basura => basura.nombre !== item.nombre)

        if (nuevosItems.length === 0) {
          props.mostrarMensaje(MENSAJE_COMPLETADO, 2000)
          props.aumentarEstampillasMoradas()
          setTimeout(() => props.setNivelSuperado(), 2000)
        }

        return nuevosItems
      })
    },
    [props],
  )

  return (
    <DragDropContextProvider style={{ height: '100%', width: '100%' }}>
      <ImageBackground
        style={styles.juego3}
        source={imagenes.fondoPistaSucia}
        resizeMode='cover'
      >
        {/* caneca de basura */}
        <Droppable
          id='caneca'
          droppableId={'caneca'}
          style={{
            width: '20%',
            aspectRatio: 0.8,
            position: 'absolute',
            right: '0%',
            bottom: '0%',
          }}
        >
          <Image
            source={imagenes.caneca}
            style={{
              width: '100%',
              height: '100%',
              resizeMode: 'stretch',
            }}
          />
        </Droppable>

        {/* Items de la basura*/}
        {basuraItems.map(item => (
          <Draggable
            key={item.nombre}
            item={{ nombre: item.nombre }}
            targetId={'caneca'}
            onDrop={handleDrop}
            style={{
              resizeMode: 'contain',
              aspectRatio: 1.6,
              width: '20%',
              position: 'absolute',
              left: `${item.cordX}%`,
              top: `${item.cordY}%`,
              borderRadius: 20,
            }}
          >
            <Animatable.Image
              {...animaciones.pulso}
              source={item.imagen}
              style={{ width: '100%', height: '100%', resizeMode: 'contain' }}
            />
          </Draggable>
        ))}

        {/* Personaje Paula */}
        <View>
          <Image
            source={imagenes.paula_patinando2}
            style={{
              height: '50%',
              width: 'auto',
              aspectRatio: 0.5,
              resizeMode: 'contain',
            }}
          />
        </View>

        {/* Personaje Jesús */}
        <View>
          <Image
            source={imagenes.jesus_patinando2}
            style={{
              height: '50%',
              width: 'auto',
              aspectRatio: 0.6,
              resizeMode: 'contain',
            }}
          />
        </View>
        <TouchableOpacity
          style={styles.bocinaImg}
          onPress={() => props.mostrarMensaje(MENSAJE_INICIAL_2, 3000)}
        >
          <Animatable.Image
            {...animaciones.bocina}
            style={styles.bocinaImg}
            source={require('../../../../../assets/bocina3.png')}
          />
        </TouchableOpacity>
      </ImageBackground>
    </DragDropContextProvider>
  )
}

export default Parte3
