import { useCallback, useEffect, useRef, useState } from 'react'
import { Image, ImageBackground, Text, TouchableOpacity, View } from 'react-native'
import * as Animatable from 'react-native-animatable'
import { DragDropContextProvider, Draggable, Droppable } from './dragAndDrope'
import { animaciones, imagenes } from './assets'
import styles from './styles'
import AnimedImage from './AnimedImage'

const paula = [
  { nombre: 'hamburguesa', imagen: imagenes.hamburguesa },
  { nombre: 'agua', imagen: imagenes.agua },
]

const jesus = [
  { nombre: 'pizza', imagen: imagenes.pizza },
  { nombre: 'soda', imagen: imagenes.soda },
]

const menu = [
  [
    { nombre: 'hamburguesa', imagen: imagenes.hamburguesa },
    { nombre: 'soda', imagen: imagenes.soda },
  ],
  [
    { nombre: 'pizza', imagen: imagenes.pizza },
    { nombre: 'batido', imagen: imagenes.batido },
  ],
  [
    { nombre: 'hotdog', imagen: imagenes.hotdog },
    { nombre: 'agua', imagen: imagenes.agua },
  ],
]

const MENSAJE_INICIAL = 'Ayuda a Paula y Jesús a tomar su pedido para la cena.'
const MENSAJE_INICIAL_2 = 'Arrastra el pedido del mesero hacia ellos. '
const MENSAJE_COMPLETADO = '¡Bien hecho!'

const Parte1 = props => {
  const [menuItems, setMenuItems] = useState(menu)
  const [paulaItems, setPaulaItems] = useState(paula)
  const [jesusItems, setJesusItems] = useState(jesus)
  const [triggerJesus, setTriggerJesus] = useState(false)
  const [triggerPaula, setTriggerPaula] = useState(false)
  const paulaItemsRef = useRef(paula)
  const jesusItemsRef = useRef(jesus)

  useEffect(() => {
    paulaItemsRef.current = paulaItems
  }, [paulaItems])

  useEffect(() => {
    jesusItemsRef.current = jesusItems
  }, [jesusItems])

  useEffect(() => {
    props.mostrarMensaje(MENSAJE_INICIAL, 4000)
    const timer = setTimeout(() => {
      props.mostrarMensaje(MENSAJE_INICIAL_2, 3500)
    }, 4100)

    return () => clearTimeout(timer)
  }, [])

  const handleDropFail = useCallback(
    (item, droppableId) => {
      const [nombre] = droppableId
      if (nombre === 'paula') setTriggerPaula(true)
      if (nombre === 'jesus') setTriggerJesus(true)
      props.aumentarErrores()
    },
    [props.aumentarErrores],
  )
  const handleDrop = useCallback(
    (item, droppableId) => {
      const newPaula = paulaItemsRef.current.filter(i => i?.nombre !== item.nombre)
      setPaulaItems(newPaula)

      // Filtrar el item de jesus
      const newJesus = jesusItemsRef.current.filter(i => i?.nombre !== item.nombre)
      setJesusItems(newJesus)

      // Filtrar del menú
      setMenuItems(prevMenu =>
        prevMenu.map(combo => combo.filter(i => i?.nombre !== item.nombre)),
      )

      console.log('⏱️ [3] setState calls fired')

      // ✅ Verificar condición de completado DESPUÉS de actualizar
      if (newPaula.length === 0 && newJesus.length === 0) {
        console.log('⏱️ [4] Game completed!')
        props.mostrarMensaje(MENSAJE_COMPLETADO, 2000)
        props.aumentarEstampillasAmarillas()
        setTimeout(() => {
          props.setNivelSuperado()
        }, 2000)
      }
    },
    [props],
  )

  return (
    <DragDropContextProvider style={{ height: '100%', width: '100%' }}>
      <ImageBackground
        style={styles.juego1}
        source={imagenes.fondoRestaurante}
        resizeMode='cover'
      >
        {/* Personaje Paula */}
        <View>
          <Droppable
            key='paula-dialogo'
            id={'paula-dialogo'}
            droppableId={['paula', paulaItems[0]?.nombre, paulaItems[1]?.nombre]}
            style={styles.dialogoDropZone}
          >
            <Image
              style={{
                ...styles.dialogoImagen,
                opacity: paulaItems[0] ? 1 : 0,
              }}
              source={imagenes.dialogo}
            />

            <View style={styles.parejaEnBurbuja}>
              {paulaItems[0] && paulaItems[1] && (
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Image
                    source={paulaItems[0].imagen}
                    style={[styles.iconoComida]}
                  />
                  <Text style={{ ...styles.txtpuntaje, color: '#000' }}> +</Text>
                  <Image
                    source={paulaItems[1].imagen}
                    style={[styles.iconoBebida]}
                  />
                </View>
              )}
              {paulaItems[0] && !paulaItems[1] && (
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Image
                    source={paulaItems[0].imagen}
                    style={[styles.iconoComida, { width: '80%' }]}
                  />
                </View>
              )}
            </View>
          </Droppable>
          <Droppable
            key='paula-personaje'
            id={'paula-personaje'}
            droppableId={['paula', paulaItems[0]?.nombre, paulaItems[1]?.nombre]}
            style={styles.personajeDropZone}
          >
            <AnimedImage
              initialImage={imagenes.paula}
              animationFrames={[imagenes.paula_negando1, imagenes.paula_negando2]}
              style={styles.personajeImagen}
              frameDuration={500}
              loop={2}
              trigger={triggerPaula}
              onFinish={() => setTriggerPaula(false)}
            />
          </Droppable>
        </View>

        {/* Personaje Jesús */}
        <View>
          <Droppable
            key='jesus-dialogo'
            id={'jesus-dialogo'}
            droppableId={['jesus', jesusItems[0]?.nombre, jesusItems[1]?.nombre]}
            style={styles.dialogoDropZone}
          >
            <Image
              style={{
                ...styles.dialogoImagen,
                opacity: jesusItems[0] ? 1 : 0,
              }}
              source={imagenes.dialogo}
            />
            <View style={styles.parejaEnBurbuja}>
              {jesusItems[0] && jesusItems[1] && (
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Image
                    source={jesusItems[0].imagen}
                    style={[styles.iconoComida]}
                  />
                  <Text style={{ ...styles.txtpuntaje, color: '#000' }}> +</Text>
                  <Image
                    source={jesusItems[1].imagen}
                    style={[styles.iconoBebida]}
                  />
                </View>
              )}
              {jesusItems[0] && !jesusItems[1] && (
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Image
                    source={jesusItems[0].imagen}
                    style={[styles.iconoComida, { width: '80%' }]}
                  />
                </View>
              )}
            </View>
          </Droppable>
          <Droppable
            key='jesus-personaje'
            id={'jesus-personaje'}
            droppableId={['jesus', jesusItems[0]?.nombre, jesusItems[1]?.nombre]}
            style={styles.personajeDropZone}
          >
            <AnimedImage
              initialImage={imagenes.jesus}
              animationFrames={[imagenes.jesus_negando1, imagenes.jesus_negando2]}
              style={styles.personajeImagen}
              frameDuration={500}
              loop={2}
              trigger={triggerJesus}
              onFinish={() => setTriggerJesus(false)}
            />
          </Droppable>
        </View>

        {/* Mesero */}
        <View>
          <View style={styles.dialogoDropZone}>
            <Image
              style={{
                ...styles.dialogoImagen,
                height: '140%',
                aspectRatio: 0.7,
              }}
              source={imagenes.dialogo}
            />
            <View style={{ ...styles.parejaEnBurbuja, marginTop: '0%' }}>
              {menuItems.map((combo, index) => (
                <View
                  key={`combo-${index}`}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    minWidth: '100%',
                  }}
                >
                  {combo[0] && combo[1] && (
                    <>
                      <Draggable
                        item={{ nombre: combo[0].nombre }}
                        targetId={combo[0].nombre}
                        onDrop={handleDrop}
                        onDropFail={handleDropFail}
                        style={{ ...styles.iconoComida, width: '35%' }}
                      >
                        <Animatable.Image
                          {...animaciones.pulso}
                          source={combo[0].imagen}
                          style={{
                            height: '100%',
                            width: '100%',
                            resizeMode: 'contain',
                          }}
                        />
                      </Draggable>
                      <Text style={{ ...styles.txtpuntaje, color: '#000' }}> +</Text>
                      <Draggable
                        item={{ nombre: combo[1].nombre }}
                        targetId={combo[1].nombre}
                        onDrop={handleDrop}
                        onDropFail={handleDropFail}
                        style={{ ...styles.iconoBebida, width: '35%' }}
                      >
                        <Animatable.Image
                          {...animaciones.pulso}
                          source={combo[1].imagen}
                          style={{
                            height: '100%',
                            width: '100%',
                            resizeMode: 'contain',
                          }}
                        />
                      </Draggable>
                    </>
                  )}
                  {combo[0] && !combo[1] && (
                    <Draggable
                      item={{ nombre: combo[0].nombre }}
                      targetId={combo[0].nombre}
                      onDrop={handleDrop}
                      onDropFail={handleDropFail}
                      style={{ ...styles.iconoComida, width: '50%' }}
                    >
                      <Animatable.Image
                        {...animaciones.pulso}
                        source={combo[0].imagen}
                        style={{
                          height: '100%',
                          width: '100%',
                          resizeMode: 'contain',
                        }}
                      />
                    </Draggable>
                  )}
                </View>
              ))}
            </View>
          </View>
          <Image
            source={imagenes.mesero}
            style={{
              ...styles.personajeImagen,
              ...styles.personajeDropZone,
              aspectRatio: 0.5,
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

export default Parte1
