import { useState, useEffect, useRef } from 'react'
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Modal,
  ImageBackground,
} from 'react-native'
import * as Speech from 'expo-speech'
import * as Animatable from 'react-native-animatable'
import LottieView from 'lottie-react-native'
import { RP } from '../../../../utils/constants/routes.constants'
import styles from './components/styles'
import { ErrorIcon } from '../../../../components/ErrorIcon/ErrorIcon'
import { useActivity } from '../../../../hooks/useActivity'
import { useProgress } from '../../../../hooks/useProgress'
import { PHASES } from '../../../../utils/constants/phases.constants'
import { useSpeech } from '../../../../hooks/useSpeech'

const celebracion = require('../../../../components/Celebration.json')
const arrayMainObject = [
  {
    name: 'guitarra',
    item: ['Con cuerdas', 'Sonido Musical', 'Instrumento', 'De Madera'],
    image: require('../../../../assets/ActImg/guitarra.png'),
  },
  {
    name: 'libro',
    item: [
      'Con hojas',
      'Para Leer',
      'Tiene Dibujos',
      'Tiene Letras',
      'Abre y Cierra',
    ],
    image: require('../../../../assets/ActImg/libro.png'),
  },
  {
    name: 'roca',
    item: ['Es Dura', 'Pesada', 'Es Maciza', 'Grande'],
    image: require('../../../../assets/ActImg/roca.png'),
  },
  {
    name: 'carro',
    item: ['Con Ruedas', 'Es Rápido', 'Tiene Puertas', 'Con Luces', 'Con Motor'],
    image: require('../../../../assets/ActImg/carro.png'),
  },
  {
    name: 'oso',
    item: ['Con Pelaje', 'Con Garras', 'Come Miel', 'Es fuerte', 'Animal Salvaje'],
    image: require('../../../../assets/ActImg/oso.png'),
  },
]
const animaciones = {
  rotar: {
    animation: 'rotate',
    duration: 3000,
    easing: 'linear',
    iterationCount: 'infinite',
  },
  bocina: {
    animation: 'tada',
    duration: 1500,
    easing: 'ease-in-out',
    iterationCount: 'infinite',
  },
}
const Act2D = ({ navigation }) => {
  const pointCorrectRef = useRef(1)
  const [pointCorrect, setPointCorrect] = useState(1)
  const [pointIncorrect, setPointIncorrect] = useState(0)
  const [stampYellow, setStampYellow] = useState(0)
  const [stampBlue, setStampBlue] = useState(0)
  const [stampPurple, setStampPurple] = useState(0)
  const [objectActual, setObjectActual] = useState([])
  const [usedObjects, setUsedObjects] = useState([])
  const [optionsArray, setOptionsArray] = useState([])
  const [modalState, setModalState] = useState(false)
  const [modalVisible, setModalVisible] = useState(false)
  const [arrowModal, setArrowModal] = useState(false)
  const [coloredViews, setColoredViews] = useState([])
  const [correctSelections, setCorrectSelections] = useState([])
  const [startedAt, setStartedAt] = useState(new Date().toISOString())
  const { getActivity } = useActivity()
  const {
    title,
    description: rawDescription,
    numberOfAttempts,
    _id: _idActivity,
  } = getActivity(PHASES.denomination, 2)
  const description = Array.isArray(rawDescription)
    ? rawDescription[0]
    : rawDescription
  const { speak } = useSpeech(null)
  const { submitProgress } = useProgress()

  useEffect(() => {
    setModalVisible(true)
    const timeoutId = setTimeout(() => {
      speak(
        'Selecciona las cualidades y características pertenecientes al objeto para que este se termine de formar.',
      )
    }, 1500)
    chooseItems()
    return () => {
      clearTimeout(timeoutId)
      Speech.stop()
    }
  }, [])
  useEffect(() => {
    pointCorrectRef.current = pointCorrect
  }, [pointCorrect])

  // Función para cargar algo randmon
  const randomLoad = arr => arr[Math.floor(Math.random() * arr.length)]

  // Funcion para retornar un numero random
  const randomIndex = arr => {
    return Math.floor(Math.random() * arr.length)
  }

  // Función para retornar elemento random. Espera un array y la cantidad de elementos que quiere que retorne
  const random = (arr, length = null) => {
    const shuffled = arr.sort(() => Math.random() - 0.5)
    return shuffled.slice(0, length !== null ? length : arr.length)
  }

  // Funcion para mezclar arreglos y retornar todo en un solo
  const shuffleArrays = (...arrays) => {
    // Combinar todos los arreglos en un solo
    const combinedArray = [].concat(...arrays)

    // Mezclar el arreglo  forma aleatoria
    for (let i = combinedArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[combinedArray[i], combinedArray[j]] = [combinedArray[j], combinedArray[i]]
    }

    return combinedArray
  }

  // Pintar el Grid para ocultar partes del objeto
  const colorGrid = () => {
    const whiteViewIndices = []
    while (whiteViewIndices.length < 3) {
      const rand = Math.floor(Math.random() * 6)
      if (!whiteViewIndices.includes(rand)) {
        whiteViewIndices.push(rand)
      }
    }
    setColoredViews(whiteViewIndices)
  }

  // Función para poner las 3 caracterisiticas y el objeto
  const chooseItems = () => {
    // Llamar funcion par apintar el grid
    colorGrid()

    // Seleccionar el objeto con el que se va ajugar
    let object
    do {
      object = random(arrayMainObject, 1)
    } while (
      (objectActual.length && objectActual[0].name === object[0].name) || // Evitar el mismo objeto actual
      (usedObjects.includes(object[0].name) &&
        usedObjects.length < arrayMainObject.length) // Evitar repetidos en usedObjects
    )
    const correctOptions = random(object[0].item, 3)

    // Seleccionar las 3 caracterisiticas incorrectas
    const incorrectItems = chooseIncorrectItems(object[0].name)

    // Array con 3 items correcto y 3 incorrectos
    const finalArray = shuffleArrays(correctOptions, incorrectItems)
    setOptionsArray(finalArray)
    setObjectActual(object)
  }

  // Función para sacar 3 caracterisiticas incorrectas
  const chooseIncorrectItems = nameExclude => {
    // Selecciona de todos los objetos excliyendo el que esta en juego
    const filteredArray = arrayMainObject.filter(item => item.name !== nameExclude)

    // Hacer un array general de todos los items/caractersticas
    const allItems = filteredArray.flatMap(item => item.item)

    // Selecciona solo 3 aleatorios de esos items
    const itemsIncorrect = random(allItems, 3)
    return itemsIncorrect
  }

  // Función para validar si las respuestas son correctas o neh.
  const handleButton = (value, indexItem) => {
    // Cargar todas las caracteristicas del objeto en juego
    const arrayItems = objectActual[0].item

    // Validar si la caractersitica selecionada esta dentro del objeto en juego
    const result = arrayItems.includes(value)

    if (result) {
      // Actualizar el estado para incluir el índice del botón que fue correcto
      setCorrectSelections(prevSelections => [...prevSelections, indexItem])

      // Elminar un item random de los contenedores coloreados
      const index = randomIndex(coloredViews)
      const newValue = [...coloredViews]
      newValue.splice(index, 1)

      if (newValue.length <= 0) {
        setTimeout(() => {
          const point = pointCorrect + 1
          setPointCorrect(point)
          setPointIncorrect(0)
          setUsedObjects([...usedObjects, objectActual[0].name])
          setCorrectSelections([])
          if (point - 1 === arrayMainObject.length) {
            setStampPurple(1)
            setModalState(true)
            speak('¡Felicitaciones! Has completado todos los niveles')
            return
          }
          if (point === 2) {
            setStampYellow(1)
          } else if (point === 4) {
            setStampBlue(1)
          } else {
            speak(randomLoad(['¡Correcto!', '¡Excelente!', '¡Muy Bien!']))
          }
          chooseItems()
        }, 800)
        speak(randomLoad(['Correcto!', 'Excelente!', 'Muy Bien!']))
        setColoredViews(newValue)
      } else {
        setColoredViews(newValue)
      }
    } else if (pointIncorrect < numberOfAttempts - 1) {
      let point = pointIncorrect + 1
      setPointIncorrect(point)
    } else {
      speak('Inténtalo de nuevo.')
      setCorrectSelections([])
      const score = stampYellow + stampBlue + stampPurple
      const body = {
        _idActivity,
        approved: false,
        numberOfErrors: numberOfAttempts,
        startedAt,
        endedAt: new Date().toISOString(),
        score,
      }
      console.warn('❌ Intento fallido en denominación 2. Enviando progreso:', body)
      submitProgress(body)

      const currentPoint = pointCorrectRef.current
      const point = currentPoint <= 1 ? 1 : currentPoint - 1
      setPointIncorrect(0)
      setPointCorrect(point)
      if (point === 1) {
        setStampYellow(0)
      } else if (point === 3) {
        setStampBlue(0)
      }

      const updatedUsedObjects = [...usedObjects]
      updatedUsedObjects.pop()
      setUsedObjects(updatedUsedObjects)
      chooseItems()
    }
  }

  const handleEndActivity = () => {
    const score = stampYellow + stampBlue + stampPurple
    const body = {
      _idActivity,
      approved: true,
      numberOfErrors: pointIncorrect,
      startedAt,
      endedAt: new Date().toISOString(),
      score,
    }
    console.warn('🎉 Actividad denominación 2 completada. Enviando progreso:', body)
    submitProgress(body)
    setModalState(false)
    setPointCorrect(1)
    setStampYellow(0)
    setStampBlue(0)
    setStampPurple(0)
    setUsedObjects([])
    navigation.navigate(RP.denomination.three)
  }

  // Función para continuar con el juego
  const startGame = (value = null) => {
    if (arrowModal || value) {
      Speech.stop()
      speak('Vamos a jugar!')
      setModalVisible(false)
    }
  }
  //region PANTALLA
  return (
    <ImageBackground
      source={require('../../../../assets/fondo3.png')}
      style={styles.container}
    >
      <View style={{ marginLeft: 40, alignSelf: 'flex-start' }}>
        <Text style={styles.instructions1}>{title}</Text>
      </View>
      <View style={styles.innerContainer}>
        <View style={styles.contenedorActividad}>
          <View styles={styles.contenedorIzq}>
            <View style={styles.gridMain}>
              <ImageBackground
                source={
                  objectActual.length
                    ? objectActual[0].image
                    : require('../../../../assets/ActImg/roca.png')
                }
                style={styles.imageBackground}
                resizeMode='contain'
              >
                <View style={styles.gridButtonsMain}>
                  {[...Array(6)].map((_, index) => (
                    <View
                      key={index}
                      style={[
                        styles.buttonContainerMain,
                        {
                          backgroundColor: coloredViews.includes(index)
                            ? 'white'
                            : 'transparent',
                        },
                      ]}
                    ></View>
                  ))}
                </View>
              </ImageBackground>
            </View>
          </View>
          <View style={styles.contenedorDer}>
            <View style={styles.buttons}>
              <View style={styles.gridButtons}>
                {optionsArray.map((option, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.buttonContainer,
                      correctSelections.includes(index) && { opacity: 0 },
                    ]}
                    disabled={correctSelections.includes(index)}
                    onPress={() => handleButton(option, index)}
                  >
                    <Text style={styles.buttonText}>{option}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
          <TouchableOpacity
            style={styles.bocinaImg}
            onPress={() => speak(description)}
          >
            <Animatable.Image
              {...animaciones.bocina}
              style={styles.bocinaImg}
              source={require('../../../../assets/bocina3.png')}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.viewPuntaje}>
          <View>
            <TouchableOpacity
              onPress={() => {
                navigation.navigate(RP.denomination.three)
              }}
            >
              <Text style={styles.txtpuntaje}>PUNTAJE</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.viewScore}>
            <Text style={{ fontSize: 40 }}>
              {stampYellow + stampBlue + stampPurple}
            </Text>
          </View>
          <View style={styles.childOverlay}>
            <Animatable.Image
              {...(stampYellow > 0 ? animaciones : {})}
              style={[styles.imagePoint, { opacity: stampYellow > 0 ? 1 : 0.3 }]}
              source={require('../../../../assets/estampillas/estampillaAmarilla.png')}
            />
            <Text style={styles.pointStyle}>X {stampYellow}</Text>
          </View>

          <View style={styles.childOverlay}>
            <Animatable.Image
              {...(stampBlue > 0 ? animaciones : {})}
              style={[styles.imagePoint, { opacity: stampBlue > 0 ? 1 : 0.3 }]}
              source={require('../../../../assets/estampillas/estampillaAzul.png')}
            />
            <Text style={styles.pointStyle}>X {stampBlue}</Text>
          </View>

          <View style={styles.childOverlay}>
            <Animatable.Image
              {...(stampPurple > 0 ? animaciones : {})}
              style={[styles.imagePoint, { opacity: stampPurple > 0 ? 1 : 0.3 }]}
              source={require('../../../../assets/estampillas/estampillaMorada.png')}
            />
            <Text style={styles.pointStyle}>X {stampPurple}</Text>
          </View>
          <ErrorIcon
            style={styles.errorIcon}
            textStyle={styles.errorText}
            errorText={`${pointIncorrect}/${numberOfAttempts}`}
          />
        </View>
      </View>
      <Modal
        animationType='slide'
        transparent={true}
        visible={modalVisible}
        statusBarTranslucent={true}
      >
        <View style={styles.modalContainer}>
          <Animatable.View animation='fadeInUp' style={styles.modalContentMain}>
            <Animatable.Text
              style={styles.titleStyle}
              animation='fadeInDown'
              duration={1000}
            >
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                }}
              >
                <Text style={styles.titleStyle}>Completando Trazos</Text>
                <Image
                  source={require('../../../../assets/bocina.png')}
                  style={{ width: 20, height: 20, marginLeft: 10 }}
                />
              </View>
            </Animatable.Text>

            <Animatable.View
              style={styles.borderStyle}
              animation='bounceIn'
              duration={1000}
            />

            <Animatable.Text
              style={styles.messageStyle}
              animation='fadeInUp'
              duration={1000}
            >
              Selecciona las cualidades y características pertenecientes al objeto
              para que este se termine de formar.
            </Animatable.Text>

            <View style={styles.background}>
              <View style={styles.mainModalImg}>
                <View>
                  <Animatable.View
                    iterationCount='infinite'
                    direction='alternate'
                    animation={{
                      0: { translateY: 0 },
                      0.5: { translateY: -30 },
                      1: { translateY: 0 },
                    }}
                  >
                    <Image
                      source={require('../../../../assets/flecha.png')}
                      style={[
                        styles.arrowSize,
                        { transform: [{ scaleX: -1 }] },
                        { marginLeft: 30 },
                      ]}
                    />
                  </Animatable.View>
                </View>
              </View>
            </View>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => startGame(true)}
            >
              <Text style={styles.closeButtonText}>Jugar</Text>
            </TouchableOpacity>
          </Animatable.View>
        </View>
      </Modal>

      <Modal
        animationType='slide'
        transparent={true}
        visible={modalState}
        statusBarTranslucent={true}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <LottieView
              source={celebracion}
              autoPlay
              loop
              style={styles.lottieAnimation}
            />
            <Text style={styles.modalTitle}>¡Felicidades!</Text>
            <Text style={styles.modalMessage}>
              Has completado los niveles con éxito.
            </Text>
            <TouchableOpacity style={styles.closeButton} onPress={handleEndActivity}>
              <Text style={styles.closeButtonText}>Aceptar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ImageBackground>
  )
}

export default Act2D
