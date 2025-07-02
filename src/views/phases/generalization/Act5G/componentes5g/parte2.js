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
import martina from '../../../../../assets/ActImg/martina.png'

const MENSAJE_INICIAL = '¿Que quiero para desayunar?'
const MENSAJE_INICIAL_2 = 'Toca la comida que quiere Martina!'
const MENSAJE_COMPLETADO = '¡Bien hecho!'
const MENSAJE_ESPERA = 'Genial, vamos a empacar'

const Parte2 = props => {
  const [containerLayout, setContainerLayout] = useState(null)
  const [currentInstruction, setCurrentInstruction] = useState(null)
  const [correctClothes, setCorrectClothes] = useState(null)
  const [isWaitingForSelection, setIsWaitingForSelection] = useState(false)
  const [usedInstructions, setUsedInstructions] = useState([])
  const [hiddenClothes, setHiddenClothes] = useState([])
  const [correctSelections, setCorrectSelections] = useState(0)
  const [showArrow, setShowArrow] = useState(true)
  const [martinaImage, setMartinaImage] = useState(props.martinaImageSelected)
  const [levelCompleted, setLevelCompleted] = useState(false)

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

  const desayuno = {
    Torta: require('../../../../../assets/ActImg/cocina_obj1.png'),
    Cafe: require('../../../../../assets/ActImg/cocina_obj2.png'),
    Cereal: require('../../../../../assets/ActImg/yoguCereal.png'),
    Frutas: require('../../../../../assets/ActImg/desayuFrutas.png'),
  }

  const martiRopa = {
    conjunto1: require('../../../../../assets/ActImg/marticonjunto1.png'),
    conjunto2: require('../../../../../assets/ActImg/marticonjunto2.png'),
    conjunto3: require('../../../../../assets/ActImg/marticonjunto3.png'),
  }

  const instruccion = {
    uno: 'Quiero tortica',
    dos: 'Quiero cafesito',
    tres: 'Quiero cereal',
    cuatro: 'Quiero Frutica pape',
  }

  const instructionToClothes = {
    uno: 'Torta',
    dos: 'Cafe',
    tres: 'Cereal',
    cuatro: 'Frutas',
  }

  const instructionToMartinaImage = {
    uno: martiRopa.conjunto1,
    dos: martiRopa.conjunto2,
    tres: martiRopa.conjunto3,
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
    const correspondingClothes = instructionToClothes[randomKey]

    setCurrentInstruction(selectedInstruction)
    setCorrectClothes(correspondingClothes)
    setIsWaitingForSelection(true)

    // Reproducir la instrucción
    try {
      await mensaje(selectedInstruction)
    } catch (error) {
      console.error('Error al reproducir instrucción:', error)
    }
  }

  //manejar la selección de un tarro
  const handleClothesSelection = async clothesType => {
    if (!isWaitingForSelection || levelCompleted) return // Solo permitir selección después de escuchar instrucción y si no completo nivel

    if (clothesType === correctClothes) {
      // Respuesta correcta
      console.log('¡Correcto!')
      await mensaje('¡Muy bien!')

      // Marcar la instrucción como usada
      const instructionKey = Object.keys(instructionToClothes).find(
        key => instructionToClothes[key] === correctClothes
      )
      setUsedInstructions(prev => [...prev, instructionKey])

      const newMartinaImage = instructionToMartinaImage[instructionKey]
      setMartinaImage(newMartinaImage)

      // Ocultar la ropa seleccionada
      setHiddenClothes(prev => [...prev, clothesType])

      const newCorrectSelections = correctSelections + 1
      setCorrectSelections(newCorrectSelections)

      if (clothesType === correctClothes) {
        setLevelCompleted(true)
        props.mostrarMensaje(MENSAJE_ESPERA, 2000)
        props.aumentarEstampillasAmarillas()
        setTimeout(() => {
          props.setNivelSuperado()
        }, 2000)
      }
    } else {
      // Respuesta incorrecta
      console.log('Incorrecto, intenta de nuevo')
      mensaje('Intenta de nuevo')
    }

    // Resetear para la próxima ronda
    if (!levelCompleted) {
      setCurrentInstruction(null)
      setCorrectClothes(null)
      setIsWaitingForSelection(false)
    }
  }

  return (
    <View style={styles.contenedorActividad}>
      <ImageBackground
        source={require('../../../../../assets/ActImg/cocinaMartina.png')}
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
                  top: containerLayout.width * -0.001,
                  right: containerLayout.height * -0.05,
                  width: containerLayout.width * 0.2,
                  height: containerLayout.height * 0.2,
                },
              ]}
            >
              <TouchableOpacity onPress={handleBocinaTap}>
                <Text style={styles.arrowIndicator}>🔊</Text>
              </TouchableOpacity>
            </Animatable.View>
            {showArrow && (
              <Animatable.View
                animation='bounce'
                iterationCount='infinite'
                duration={1500}
                style={[
                  {
                    position: 'absolute',
                    top: containerLayout.width * 0.1, // Debajo de la bocina
                    right: containerLayout.height * -0.025, // Centrada con la bocina
                    width: containerLayout.width * 0.2,
                    height: containerLayout.height * 0.2,
                  },
                ]}
              >
                <Text style={styles.arrowIndicator}>🔺</Text>
              </Animatable.View>
            )}
            <Image
              source={martinaImage}
              style={[
                styles.martinaStyle,
                {
                  position: 'absolute',
                  bottom: containerLayout.width * 0.01,
                  left: containerLayout.height * 1.4,
                },
              ]}
            />
            {!hiddenClothes.includes('Torta') && (
              <TouchableOpacity
                onPress={() => handleClothesSelection('Torta')}
                style={[
                  {
                    position: 'absolute',
                    top: containerLayout.width * 0.2,
                    left: containerLayout.height * 0.3,
                  },
                ]}
              >
                <Image source={desayuno.Torta} style={styles.comidaImg} />
              </TouchableOpacity>
            )}
            {!hiddenClothes.includes('Cafe') && (
              <TouchableOpacity
                onPress={() => handleClothesSelection('Cafe')}
                style={[
                  {
                    position: 'absolute',
                    top: containerLayout.width * 0.17,
                    left: containerLayout.height * 0.6,
                  },
                ]}
              >
                <Image source={desayuno.Cafe} style={[styles.comidaImg]} />
              </TouchableOpacity>
            )}
            {!hiddenClothes.includes('Cereal') && (
              <TouchableOpacity
                onPress={() => handleClothesSelection('Cereal')}
                style={[
                  {
                    position: 'absolute',
                    top: containerLayout.width * 0.01,
                    left: containerLayout.height * 0.8,
                  },
                ]}
              >
                <Image source={desayuno.Cereal} style={[styles.comidaImg]} />
              </TouchableOpacity>
            )}
            {!hiddenClothes.includes('Frutas') && (
              <TouchableOpacity
                onPress={() => handleClothesSelection('Frutas')}
                style={[
                  {
                    position: 'absolute',
                    top: containerLayout.width * 0.18,
                    left: containerLayout.height * 0.85,
                  },
                ]}
              >
                <Image source={desayuno.Frutas} style={[styles.comidaImg]} />
              </TouchableOpacity>
            )}
          </>
        )}
        {currentInstruction && (
          <View style={styles.instructionDisplay}>
            <Text style={styles.instructionText}>{currentInstruction}</Text>
          </View>
        )}
      </ImageBackground>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF',
  },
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
  innerContainer: {
    flex: 0.96,
    justifyContent: 'space-between',
    flexDirection: 'row',
    width: '90%',
  },
  contenedorActividad: {
    flexDirection: 'row',
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    borderRadius: 30,
    alignContent: 'space-between',
    //borderWidth: 4,
    //borderColor: 'rgba(243, 150, 80, 1)',
  },
  fondoEscena: {
    flex: 1,
    borderRadius: 30,
    overflow: 'hidden',
  },
  comidaImg: {
    width: 70,
    height: 70,
    resizeMode: 'contain',
  },
  martinaStyle: {
    width: 120,
    height: 250,
    resizeMode: 'contain',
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
  },
})
export default Parte2
