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
//const MENSAJE_COMPLETADO = '¡Bien hecho!'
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
  const [currentInstruction, setCurrentInstruction] = useState(null)
  const [correctComida, setCorrectComida] = useState(null)
  const [isWaitingForSelection, setIsWaitingForSelection] = useState(false)
  const [usedInstructions, setUsedInstructions] = useState([])
  const [hiddenComida] = useState([])
  const [showArrow, setShowArrow] = useState(true)
  const [levelCompleted, setLevelCompleted] = useState(false)
  const [martinaImage, setMartinaImage] = useState(props.martinaImageSelected)
  const [personalItems, setPersonalItems] = useState(personal)
  const [pescaItems, setPescaItems] = useState(pesca)

  useEffect(() => {
    //props.mostrarMensaje(MENSAJE_INICIAL, 2000)
    setTimeout(() => {
      //props.mostrarMensaje(MENSAJE_INICIAL_2, 3000)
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
    uno: 'Metela al rojo',
    dos: 'Metela al Verde',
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
    if (isWaitingForSelection) return // Evitar múltiples toques mientras espera selección

    if (showArrow) {
      setShowArrow(false)
    }
    // Obtener instrucciones disponibles (no usadas)
    const instructionKeys = Object.keys(instruccion)
    const availableInstructions = instructionKeys.filter(
      key => !usedInstructions.includes(key)
    )

    // Si no hay instrucciones disponibles, mostrar mensaje
    if (availableInstructions.length === 0) {
      mensaje('¡Has completado todas las instrucciones!')
      return
    }

    // Obtener una instrucción aleatoria de las disponibles
    const randomKey =
      availableInstructions[Math.floor(Math.random() * availableInstructions.length)]
    const selectedInstruction = instruccion[randomKey]

    setCurrentInstruction(selectedInstruction)
    setIsWaitingForSelection(true)

    // Reproducir la instrucción
    try {
      await mensaje(selectedInstruction)
    } catch (error) {
      console.error('Error al reproducir instrucción:', error)
    }
  }

  const handleDrop = (item, droppableId) => {
    const nuevosItems = personalItems.filter(
      personal => personal.nombre !== item.nombre
    )
    const nuevosItems2 = pescaItems.filter(pesca => pesca.nombre !== item.nombre)
    setPersonalItems(nuevosItems)
    setPescaItems(nuevosItems2)
    if (nuevosItems.length && nuevosItems2.length === 0) {
      setLevelCompleted(true)
      props.mostrarMensaje(MENSAJE_ESPERA, 2000)
      setTimeout(() => {
        props.setNivelSuperado()
      }, 2000)
    } else {
      // Respuesta incorrecta
      console.log('Incorrecto, intenta de nuevo')
      mensaje('Intenta de nuevo')
    }

    // Resetear para la próxima ronda
    if (!levelCompleted) {
      setCurrentInstruction(null)
      setCorrectComida(null)
      setIsWaitingForSelection(false)
    }
  }

  const handleFailedDrop = async (item, droppableId, zoneId) => {
    if (!isWaitingForSelection || levelCompleted) return
    console.log('Incorrecto, intenta otra vez')
    await mensaje('Intenta de nuevo')
  }

  //region PANTALLA
  return (
    <DragDropContextProvider style={styles.contenedorActividad}>
      <View
        style={{
          flexDirection: 'row',
          flex: 1,
          justifyContent: 'space-between',
        }}
      >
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
                <Image source={bolsoRojo} style={styles.objImg} />
              </Droppable>
              <Droppable
                id='bolsoVerde'
                droppableId={'bolsoVerde'}
                style={styles.styleVerde}
              >
                <Image source={bolsoVerde} style={styles.objImg} />
              </Droppable>
            </>
          )}
          {currentInstruction && (
            <View style={styles.instructionDisplay}>
              <Text style={styles.instructionText}>{currentInstruction}</Text>
            </View>
          )}
        </ImageBackground>
        <ImageBackground
          source={require('../../../../../assets/ActImg/escri_obj3.png')}
          style={styles.fondoEscena2}
        >
          {personalItems.map(item => (
            <Draggable
              key={item.nombre}
              item={{ nombre: item.nombre }}
              targetId={'bolsoRojo'}
              onDrop={handleDrop}
              onDropFail={handleFailedDrop}
              style={{
                position: 'absolute',
                left: `${item.cordX}%`,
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
                left: `${item.cordX}%`,
                top: `${item.cordY}%`,
              }}
            >
              <Image source={item.imagen} style={styles.objImg} />
            </Draggable>
          ))}
        </ImageBackground>
      </View>
    </DragDropContextProvider>
  )
}

const styles = StyleSheet.create({
  instructionDisplay: {
    position: 'absolute',
    top: 15,
    left: '15%',
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  instructionText: {
    color: 'white',
    fontSize: 20,
    textAlign: 'center',
  },
  instructions1: {
    fontSize: 30,
    fontFamily: 'Akaju',
    color: '#06AED5',
    textAlign: 'left',
    textShadowColor: 'rgba(0,0,0,0.8)', // Sombra sutil negra
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  contenedorActividad: {
    flex: 1,
    borderRadius: 30,
  },
  fondoEscena: {
    flex: 0.69,
    borderRadius: 30,
    overflow: 'hidden',
    zIndex: 5,
  },
  fondoEscena2: {
    flex: 0.3,
    borderRadius: 30,
    overflow: 'hidden',
    zIndex: 100,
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
    fontFamily: 'Ocean',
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
    fontFamily: 'Ocean',
  },
  subText: {
    fontSize: 20,
    color: '#555',
    textAlign: 'center',
    marginTop: 10,
    fontFamily: 'Ocean',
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
