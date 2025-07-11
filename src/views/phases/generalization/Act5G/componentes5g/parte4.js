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
import canasta from '../../../../../assets/ActImg/canasta.png'
import pezRojo1 from '../../../../../assets/ActImg/pezRojo1.png'
import pezRojo2 from '../../../../../assets/ActImg/pezRojo2.png'
import pezRojo3 from '../../../../../assets/ActImg/pezRojo3.png'
import pezAmarillo1 from '../../../../../assets/ActImg/pezAmarillo1.png'
import pezAmarillo2 from '../../../../../assets/ActImg/pezAmarillo2.png'
import pezAmarillo3 from '../../../../../assets/ActImg/pezAmarillo3.png'
import pezAzul1 from '../../../../../assets/ActImg/pezAzul1.png'
import pezAzul2 from '../../../../../assets/ActImg/pezAzul2.png'
import pezAzul3 from '../../../../../assets/ActImg/pezAzul3.png'
import pezVerde1 from '../../../../../assets/ActImg/pezVerde1.png'
import pezVerde2 from '../../../../../assets/ActImg/pezVerde2.png'
import pezVerde3 from '../../../../../assets/ActImg/pezVerde3.png'
import cesta from '../../../../../assets/ActImg/cestaMimbre.png'

const MENSAJE_INICIAL = 'Vamos a guardar peces!'
const MENSAJE_INICIAL_2 =
  'Arrastra los peces a la canasta que corresponde segun su color!'
const MENSAJE_ESPERA = 'Genial, hemos terminado'

const pecesLibre = [
  { nombre: 'pez1', imagen: pezRojo1, cordX: 35, cordY: 45, color: 'Rojos' },
  { nombre: 'pez2', imagen: pezRojo2, cordX: 50, cordY: 50, color: 'Rojos' },
  { nombre: 'pez3', imagen: pezRojo3, cordX: 45, cordY: 50, color: 'Rojos' },
  { nombre: 'pez4', imagen: pezAmarillo1, cordX: 40, cordY: 45, color: 'Amarillos' },
  { nombre: 'pez5', imagen: pezAmarillo2, cordX: 50, cordY: 40, color: 'Amarillos' },
  { nombre: 'pez6', imagen: pezAmarillo3, cordX: 45, cordY: 35, color: 'Amarillos' },
  { nombre: 'pez7', imagen: pezAzul1, cordX: 35, cordY: 45, color: 'Azules' },
  { nombre: 'pez8', imagen: pezAzul2, cordX: 50, cordY: 50, color: 'Azules' },
  { nombre: 'pez9', imagen: pezAzul3, cordX: 45, cordY: 50, color: 'Azules' },
  { nombre: 'pez10', imagen: pezVerde1, cordX: 35, cordY: 45, color: 'Verdes' },
  { nombre: 'pez11', imagen: pezVerde2, cordX: 50, cordY: 50, color: 'Verdes' },
  { nombre: 'pez12', imagen: pezVerde3, cordX: 45, cordY: 50, color: 'Verdes' },
]

const objCestas = [
  { nombre: 'Rojos', imagen: cesta, cordX: 5, cordY: -10, id: 'Rojos' },
  { nombre: 'Verdes', imagen: cesta, cordX: 150, cordY: -10, id: 'Verdes' },
  { nombre: 'Azules', imagen: cesta, cordX: 400, cordY: -10, id: 'Azules' },
  { nombre: 'Amarillos', imagen: cesta, cordX: 550, cordY: -10, id: 'Amarillos' },
]

const Parte4 = props => {
  const [containerLayout, setContainerLayout] = useState(null)
  const [showArrow, setShowArrow] = useState(true)
  const [levelCompleted, setLevelCompleted] = useState(false)
  const [martinaImage] = useState(props.martinaImageSelected)
  const [pecesItems, setPecesItems] = useState(pecesLibre)
  const [cestaItems] = useState(objCestas)
  const [bocinaMensaje, setBocinaMensaje] = useState(null)
  const [pecesColocados, setPecesColocados] = useState([])

  useEffect(() => {
    props.mostrarMensaje(MENSAJE_INICIAL, 2000)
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
  // color a color CSS
  const getColorForText = colorName => {
    switch (colorName) {
      case 'Rojos':
        return 'red'
      case 'Verdes':
        return '#349a3b'
      case 'Amarillos':
        return 'yellow'
      case 'Azules':
        return '#5577cb'
      default:
        return 'white'
    }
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
    const mensajeBocina = MENSAJE_INICIAL_2
    setBocinaMensaje(mensajeBocina)
    try {
      await mensaje(mensajeBocina)
    } catch (error) {
      console.error('Error al reproducir instruccion', error)
    }
    setBocinaMensaje(null)
  }

  const handleDrop = (item, droppableId) => {
    const pezArrastrado = pecesItems.find(pez => pez.nombre === item.nombre)
    if (!pezArrastrado) return

    const isCorrectDrop =
      (pezArrastrado && droppableId === 'Rojos') ||
      (pezArrastrado && droppableId === 'Azules') ||
      (pezArrastrado && droppableId === 'Amarillos') ||
      (pezArrastrado && droppableId === 'Verdes')

    if (!isCorrectDrop) {
      handleFailedDrop(item, droppableId, null)
      return
    }

    const esCorrecto = pezArrastrado.color === droppableId
    if (esCorrecto) {
      const nuevosItems = pecesItems.filter(
        personal => personal.nombre !== item.nombre
      )
      setPecesItems(nuevosItems)
      //agrego pez a lista de colocados y calcu posicion canasta
      const cesta = objCestas.find(c => c.id === droppableId)
      const offsetX = Math.random() * 40 - 20 // Rango de -20 a 20
      const offsetY = Math.random() * 30 - 15 // Rango de -15 a 15

      const pezColocado = {
        ...pezArrastrado,
        cordX: cesta.cordX + 20 + offsetX, //ajusto posicion
        cordY: cesta.cordY + 40 + offsetY,
        enCanasta: true,
        canasta: droppableId,
        pequenio: true,
      }

      setPecesColocados(prev => [...prev, pezColocado])
      //verifico si peces todos colocados
      if (nuevosItems.length === 0) {
        setLevelCompleted(true)
        props.aumentarEstampillasMoradas()
        props.aumentarPuntaje(1)
        props.mostrarMensaje(MENSAJE_ESPERA, 2500)
        setTimeout(() => {
          props.setNivelSuperado()
        }, 2000)
      }
    }
  }

  const handleFailedDrop = async () => {
    if (levelCompleted) return

    console.log('Incorrecto, intenta otra vez')
    await mensaje('Intenta de nuevo')
  }

  //region PANTALLA
  return (
    <DragDropContextProvider style={styles.contenedorActividad}>
      <ImageBackground
        source={require('../../../../../assets/ActImg/muelleMartina.png')}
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
                    top: containerLayout.width * 0.15,
                    right: containerLayout.height * 0.08,
                  },
                ]}
              >
                <Text style={styles.arrowIndicator}>🔺</Text>
              </Animatable.View>
            )}
            <Image source={martinaImage} style={styles.martinaStyle} />
            <Image source={canasta} style={styles.martinaStyle} />
            {pecesItems.map(item => (
              <Draggable
                key={item.nombre}
                item={{ nombre: item.nombre }}
                targetId={item.color} //color de pez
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
            {cestaItems.map(item => (
              <Droppable
                key={item.nombre}
                item={{ nombre: item.nombre }}
                id={item.id} //id de canasta omeee
                droppableId={item.id}
                style={{
                  position: 'absolute',
                  left: `${item.cordX}`,
                  bottom: `${item.cordY}`,
                }}
              >
                <Text
                  style={[
                    styles.instructions1,
                    { color: getColorForText(item.nombre) },
                  ]}
                >
                  {item.nombre}
                </Text>
                <Image source={item.imagen} style={styles.objImg} />
              </Droppable>
            ))}
            {pecesColocados.map(pez => (
              <View
                key={`colocado-${pez.nombre}`}
                style={{
                  position: 'absolute',
                  left: `${pez.cordX}`,
                  bottom: `${pez.cordY}`,
                  zIndex: 5,
                }}
              >
                <Image
                  source={pez.imagen}
                  style={[styles.objImg, pez.pequenio && styles.objImgPequenio]}
                />
              </View>
            ))}
          </>
        )}
        {bocinaMensaje && (
          <View style={styles.instructionDisplay}>
            <Text style={styles.instructionText}>{bocinaMensaje}</Text>
          </View>
        )}
      </ImageBackground>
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
    maxWidth: '70%',
  },
  instructionText: {
    color: 'white',
    fontSize: 20,
    textAlign: 'center',
  },
  instructions1: {
    fontSize: 20,
    fontFamily: 'Akaju',
    color: 'white',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
    maxWidth: 100,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 10,
  },
  contenedorActividad: {
    flex: 1,
    borderRadius: 30,
    pointerEvents: 'box-none',
    zIndex: 1,
  },
  fondoEscena: {
    flex: 1,
    borderRadius: 30,
    overflow: 'hidden',
    zIndex: 3,
    pointerEvents: 'box-none',
    //elevation: 10,
  },
  fondoEscena2: {
    flex: 0.3,
    borderRadius: 30,
    overflow: 'hidden',
    zIndex: 9,
    elevation: 20,
    pointerEvents: 'box-none',
  },
  objImg: {
    width: 85,
    height: 85,
    resizeMode: 'contain',
  },
  objImgPequenio: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
  },
  martinaStyle: {
    width: 120,
    height: 250,
    resizeMode: 'contain',
    position: 'absolute',
    bottom: '5%',
    left: '40%',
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
    textShadowColor: 'rgba(0, 0, 0, 0.77)', // Sombra sutil negra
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
export default Parte4
