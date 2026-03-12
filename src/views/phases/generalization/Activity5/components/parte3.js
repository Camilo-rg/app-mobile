import { useEffect, useState } from 'react'
import {
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import * as Animatable from 'react-native-animatable'
import * as Speech from 'expo-speech'
import { DragDropContextProvider, Draggable, Droppable } from './dragAndDrop'
import bolsoRojo from '../../../../../assets/ActImg/bolsoRojo.png'
import bolsoVerde from '../../../../../assets/ActImg/bolsoVerde.png'
import phone from '../../../../../assets/ActImg/phone.png'
import labial from '../../../../../assets/ActImg/mama_obj2.png'
import agua from '../../../../../assets/ActImg/agua.png'
import balde from '../../../../../assets/ActImg/balde.png'
import cania from '../../../../../assets/ActImg/caniaPescar.png'
import gusano from '../../../../../assets/ActImg/gusano.png'

const MENSAJE_INICIAL = '¿Que voy a guardar?'
const MENSAJE_INICIAL_2 = 'Arrastra los objetos al bolso que corresponde!'
const MENSAJE_ESPERA = 'Genial, vamos a pescar'

const personal = [
  { nombre: 'personal1', imagen: phone, cordX: 5, cordY: 10 },
  { nombre: 'personal2', imagen: labial, cordX: 55, cordY: 60 },
  { nombre: 'personal3', imagen: agua, cordX: 25, cordY: 45 },
]
const pesca = [
  { nombre: 'pesca1', imagen: balde, cordX: 60, cordY: 15 },
  { nombre: 'pesca2', imagen: cania, cordX: 5, cordY: 70 },
  { nombre: 'pesca3', imagen: gusano, cordX: 55, cordY: 30 },
]

const Parte3 = props => {
  const [containerLayout, setContainerLayout] = useState(null)
  const [bocinaMensaje, setBocinaMensaje] = useState(null)
  const [showArrow, setShowArrow] = useState(true)
  const [levelCompleted, setLevelCompleted] = useState(false)
  const [martinaImage] = useState(props.martinaImageSelected)
  const [personalItems, setPersonalItems] = useState(personal)
  const [pescaItems, setPescaItems] = useState(pesca)

  useEffect(() => {
    props.mostrarMensaje(MENSAJE_INICIAL, 2000)
    setTimeout(() => {
      props.mostrarMensaje(MENSAJE_INICIAL_2, 3000)
    }, 2000)
  }, [])

  const mensaje = message => {
    return new Promise((resolve, reject) => {
      Speech.speak(message, {
        language: 'es-ES',
        pitch: 1.0,
        rate: 1.0,
        onDone: () => resolve(),
        onError: error => reject(error),
      })
    })
  }

  const handleLayout = event => {
    const { x, y, width, height } = event.nativeEvent.layout
    setContainerLayout({ x, y, width, height })
  }

  const instruccion = {
    uno: 'Bolso rojo cosas personales',
    dos: 'Bolso verde cosas de pesca',
  }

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
    rebote: {
      animation: 'bounce',
      iterationCount: 'infinite',
      duration: 1500,
    },
  }

  //manejar el toque de la bocina
  const handleBocinaTap = async () => {
    if (levelCompleted) return // nada si nivel completo

    if (showArrow) {
      setShowArrow(false)
    }
    const mensajeBocina = 'Toca los bolsos para escuchar la instrucción'
    setBocinaMensaje(mensajeBocina)
    try {
      await mensaje(mensajeBocina)
    } catch (error) {
      console.error('Error al reproducir instruccion', error)
    }
  }

  const handleBolsoTap = async bolsoType => {
    if (levelCompleted) return // No hacer nada si el nivel está completado

    let mensaje_bolso = ''
    if (bolsoType === 'rojo') {
      mensaje_bolso = instruccion.uno
    } else if (bolsoType === 'verde') {
      mensaje_bolso = instruccion.dos
    }

    if (mensaje_bolso) {
      try {
        await mensaje(mensaje_bolso)
      } catch (error) {
        console.error('Error al reproducir instrucción del bolso:', error)
      }
    }
  }

  const handleDrop = (item, droppableId) => {
    const isPersonalItem = personalItems.some(p => p.nombre === item.nombre)
    const isPescaItem = pescaItems.some(p => p.nombre === item.nombre)

    const isCorrectDrop =
      (isPersonalItem && droppableId === 'bolsoRojo') ||
      (isPescaItem && droppableId === 'bolsoVerde')

    if (!isCorrectDrop) {
      handleFailedDrop(item, droppableId, null)
      return
    }

    if (isPersonalItem) {
      const nuevosItems = personalItems.filter(
        personal => personal.nombre !== item.nombre
      )
      setPersonalItems(nuevosItems)
    } else if (isPescaItem) {
      const nuevosItems2 = pescaItems.filter(pesca => pesca.nombre !== item.nombre)
      setPescaItems(nuevosItems2)
    }

    const remainingPersonal = isPersonalItem
      ? personalItems.filter(p => p.nombre !== item.nombre)
      : personalItems
    const remainingPesca = isPescaItem
      ? pescaItems.filter(p => p.nombre !== item.nombre)
      : pescaItems

    if (remainingPersonal.length === 0 && remainingPesca.length === 0) {
      setLevelCompleted(true)
      props.mostrarMensaje(MENSAJE_ESPERA, 2000)
      setTimeout(() => {
        props.setNivelSuperado()
      }, 2000)
    }

    // Resetear para la próxima ronda
    if (!levelCompleted) {
      setBocinaMensaje(null)
    }
  }

  const handleFailedDrop = async (item, droppableId, zoneId) => {
    if (levelCompleted) return
    console.log('Incorrecto, intenta otra vez')
    mensaje('Intenta de nuevo')
    props.aumentarErrores()
  }

  //region PANTALLA
  return (
    <DragDropContextProvider style={styles.contenedorActividad}>
      <View style={styles.containerPrincipal}>
        <ImageBackground
          source={require('../../../../../assets/ActImg/salaMartina.png')}
          style={styles.fondoEscena}
          onLayout={handleLayout}
        >
          {containerLayout && (
            <>
              <Animatable.View
                {...animaciones.pulso}
                style={[
                  {
                    position: 'absolute',
                    top: containerLayout.width * 0.01,
                    right: containerLayout.height * 0.05,
                  },
                ]}
              >
                <TouchableOpacity onPress={handleBocinaTap}>
                  <Text style={styles.arrowIndicator}>🔊</Text>
                </TouchableOpacity>
              </Animatable.View>
              {showArrow && (
                <Animatable.View
                  {...animaciones.rebote}
                  style={[
                    {
                      position: 'absolute',
                      top: containerLayout.width * 0.15, // Debajo de la bocina
                      right: containerLayout.height * 0.08, // Centrada con la bocina
                    },
                  ]}
                >
                  <Text style={styles.arrowIndicator}>🔺</Text>
                </Animatable.View>
              )}
              <Image source={martinaImage} style={styles.martinaStyle} />
              <Droppable
                id='bolsoRojo'
                droppableId={'bolsoRojo'}
                style={styles.styleRojo}
              >
                <TouchableOpacity onPress={() => handleBolsoTap('rojo')}>
                  <Image source={bolsoRojo} style={styles.objImg} />
                </TouchableOpacity>
              </Droppable>
              <Droppable
                id='bolsoVerde'
                droppableId={'bolsoVerde'}
                style={styles.styleVerde}
              >
                <TouchableOpacity onPress={() => handleBolsoTap('verde')}>
                  <Image source={bolsoVerde} style={styles.objImg} />
                </TouchableOpacity>
              </Droppable>
            </>
          )}
          {bocinaMensaje && (
            <View style={styles.instructionDisplayP3}>
              <Text style={styles.instructionText}>{bocinaMensaje}</Text>
            </View>
          )}
        </ImageBackground>
        <ImageBackground
          source={require('../../../../../assets/ActImg/escri_obj3.png')}
          style={styles.fondoEscena2}
        ></ImageBackground>
        <View style={styles.overlayContainer}>
          {personalItems.map(item => (
            <Draggable
              key={item.nombre}
              item={{ nombre: item.nombre }}
              targetId={'bolsoRojo'}
              onDrop={handleDrop}
              onDropFail={handleFailedDrop}
              style={{
                position: 'absolute',
                left: `${69 + item.cordX * 0.31}%`,
                top: `${item.cordY}%`,
              }}
            >
              <Image source={item.imagen} style={styles.objImg} />
            </Draggable>
          ))}
          {pescaItems.map(item => (
            <Draggable
              key={item.nombre}
              item={{ nombre: item.nombre }}
              targetId={'bolsoVerde'}
              onDrop={handleDrop}
              onDropFail={handleFailedDrop}
              style={{
                position: 'absolute',
                left: `${69 + item.cordX * 0.31}%`,
                top: `${item.cordY}%`,
              }}
            >
              <Image source={item.imagen} style={styles.objImg} />
            </Draggable>
          ))}
        </View>
      </View>
    </DragDropContextProvider>
  )
}

const styles = StyleSheet.create({
  instructionDisplayP3: {
    position: 'absolute',
    top: 15,
    left: '15%',
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 5,
    justifyContent: 'center',
    alignItems: 'center',
    maxWidth: '70%',
  },
  instructionText: {
    color: 'white',
    fontSize: 20,
    textAlign: 'center',
  },
  instructions1: {
    fontSize: 30,
    fontFamily: 'akaju',
    color: '#06AED5',
    textAlign: 'left',
    textShadowColor: 'rgba(0,0,0,0.8)', // Sombra sutil negra
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  contenedorActividad: {
    flex: 1,
    borderRadius: 30,
    backgroundColor: 'transparent',
  },
  containerPrincipal: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-between',
    backgroundColor: 'transparent',
  },
  fondoEscena: {
    flex: 0.69,
    borderRadius: 30,
    overflow: 'hidden',
    zIndex: 1,
  },
  fondoEscena2: {
    flex: 0.3,
    borderRadius: 30,
    zIndex: 2,
  },
  overlayContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 10,
    //elevation: 10,
    pointerEvents: 'box-none', // toque a traves
  },
  objImg: {
    width: 85,
    height: 85,
    resizeMode: 'contain',
  },
  styleRojo: { position: 'absolute', top: '45%', left: '29%' },
  styleVerde: { position: 'absolute', top: '40%', left: '50%' },
  martinaStyle: {
    width: 120,
    height: 250,
    resizeMode: 'contain',
    position: 'absolute',
    bottom: '5%',
    left: '2%',
  },
  blurPuntaje: {
    flex: 0.2,
    overflow: 'hidden',
    borderRadius: 30,
    alignItems: 'center',
    backgroundColor: 'rgba(252, 215, 121, 0.95)',
    borderWidth: 4,
    borderColor: 'rgba(243, 150, 80, 1)',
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
    textShadowColor: 'rgba(0,0,0,0.5)', // Sombra sutil negra
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  txtpuntaje: {
    fontSize: 24,
    fontFamily: 'ocean',
    color: '#06AED5',
    margin: 20,
    textShadowColor: 'rgba(0,0,0,0.5)', // Sombra sutil negra
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  errorIcon: {
    width: 42,
    height: 40,
    marginRight: 10,
  },
  errorText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#d32f2f',
  },
  header: {
    marginLeft: 40,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    marginBottom: 5,
  },

  celebrationContainer: {
    flex: 1,
    backgroundColor: '#F9F8FD',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  celebrationAnimation: {
    width: 300,
    height: 300,
    position: 'absolute',
  },
  congratsText: {
    fontSize: 32,
    color: '#FF6F61',
    textAlign: 'center',
    marginTop: 20,
    fontFamily: 'ocean',
  },
  subText: {
    fontSize: 20,
    color: '#555',
    textAlign: 'center',
    marginTop: 10,
    fontFamily: 'ocean',
  },
  celeOver: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 10,
  },
  arrowIndicator: {
    fontSize: 40,
    textAlign: 'center',
    width: 50,
    height: 50,
  },
})
export default Parte3
