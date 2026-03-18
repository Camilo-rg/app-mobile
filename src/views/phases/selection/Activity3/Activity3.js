import { useState, useEffect } from 'react'
import { View, Image, Text, ImageBackground, TouchableOpacity } from 'react-native'
import { BlurView } from 'expo-blur'
import * as Animatable from 'react-native-animatable'
import LottieView from 'lottie-react-native'
import { imagenes } from '../../../../components/assets'
import { RP } from '../../../../utils/constants/routes.constants'
import * as NavigationBar from 'expo-navigation-bar'
import styles from './components/styles'
import { ErrorIcon } from '../../../../components/ErrorIcon/ErrorIcon'
import { useActivity } from '../../../../hooks/useActivity'
import { useProgress } from '../../../../hooks/useProgress'
import { PHASES } from '../../../../utils/constants/phases.constants'
import { useSpeech } from '../../../../hooks/useSpeech'

const objetosAprendizaje = [
  {
    id: 'fruta',
    pregunta: '¿Cuál de los dos objetos es una fruta?',
    imagen: require('../../../../assets/ActImg/fresa.png'),
    imagenIncorrecta: require('../../../../assets/ActImg/pala.png'),
  },
  {
    id: 'carro',
    pregunta: '¿Cuál de los dos objetos es un carro?',
    imagen: require('../../../../assets/ActImg/carro.png'),
    imagenIncorrecta: require('../../../../assets/ActImg/no-carro.png'),
  },
  {
    id: 'libro',
    pregunta: '¿Cuál de los dos objetos es un libro?',
    imagen: require('../../../../assets/ActImg/libro.png'),
    imagenIncorrecta: require('../../../../assets/ActImg/no-libro.png'),
  },
  {
    id: 'bota',
    pregunta: '¿Cuál de los dos objetos es una bota?',
    imagen: require('../../../../assets/ActImg/bota.png'),
    imagenIncorrecta: require('../../../../assets/ActImg/no-bota.png'),
  },
]

const animaciones = {
  pulso: {
    animation: 'pulse',
    duration: 1000,
    easing: 'ease-in-out',
    iterationCount: 'infinite',
  },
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

const NIVELES_ESTAMPILLAS = {
  0: 'amarilla',
  1: 'azul',
  3: 'morada',
}
//region ACT3S
const Act3S = ({ navigation }) => {
  const [currentLevel, setCurrentLevel] = useState(0)
  const [errores, setErrores] = useState(0)
  const [showCelebration, setShowCelebration] = useState(false)
  const [textMessage, setTextMessage] = useState('')
  const [titleMessage, setTitleMessage] = useState('')
  const [nivelActual, setNivelActual] = useState(null)
  const [nivelesCompletados, setNivelesCompletados] = useState({
    0: false,
    1: false,
    3: false,
  })
  const [score, setScore] = useState(0)
  const [startedAt, setStartedAt] = useState(new Date().toISOString())
  const { getActivity } = useActivity()
  const {
    title,
    description: rawDescription,
    numberOfAttempts,
    _id: _idActivity,
  } = getActivity(PHASES.selection, 3)
  const { submitProgress } = useProgress()
  const { speak } = useSpeech(null)

  const estampillasAmarillas = nivelesCompletados[0] ? 1 : 0
  const estampillasAzules = nivelesCompletados[1] ? 1 : 0
  const estampillasMoradas = nivelesCompletados[3] ? 1 : 0
  const description = Array.isArray(rawDescription)
    ? rawDescription[0]
    : rawDescription

  const generarNivelAleatorio = () => {
    const objetoAleatorio =
      objetosAprendizaje[Math.floor(Math.random() * objetosAprendizaje.length)]
    const options = shuffleArray([
      { id: objetoAleatorio.id, imagen: objetoAleatorio.imagen },
      { id: 'incorrecto', imagen: objetoAleatorio.imagenIncorrecta },
    ])

    return {
      pregunta: objetoAleatorio.pregunta,
      correct: objetoAleatorio.id,
      options: options,
    }
  }

  const shuffleArray = array => {
    let currentIndex = array.length
    let randomIndex

    while (currentIndex !== 0) {
      randomIndex = Math.floor(Math.random() * currentIndex)
      currentIndex--
      ;[array[currentIndex], array[randomIndex]] = [
        array[randomIndex],
        array[currentIndex],
      ]
    }

    return array
  }

  useEffect(() => {
    NavigationBar.setVisibilityAsync('hidden')

    const primerNivel = generarNivelAleatorio()
    setNivelActual(primerNivel)
    mostrarMensaje(primerNivel.pregunta, 5000)
    setTitleMessage(primerNivel.pregunta)
  }, [])

  const mostrarMensaje = (mensaje, time) => {
    setTextMessage(mensaje)
    speak(mensaje)
    setTimeout(() => {
      setTextMessage('')
    }, time)
  }

  const ganarEstampilla = nivel => {
    if (NIVELES_ESTAMPILLAS[nivel] && !nivelesCompletados[nivel]) {
      setNivelesCompletados(prev => ({
        ...prev,
        [nivel]: true,
      }))
      setScore(prev => prev + 1)
    }
  }

  const perderEstampilla = nivelDestino => {
    if (NIVELES_ESTAMPILLAS[nivelDestino] && nivelesCompletados[nivelDestino]) {
      setNivelesCompletados(prev => ({
        ...prev,
        [nivelDestino]: false,
      }))
      setScore(prev => prev - 1)
    }
  }

  const handleSelection = selectedId => {
    if (selectedId === nivelActual.correct) {
      // Opción correcta
      if (currentLevel < objetosAprendizaje.length - 1) {
        ganarEstampilla(currentLevel)
        mostrarMensaje('Muy bien!', 2000)
        setCurrentLevel(prev => prev + 1)
        const siguienteNivel = generarNivelAleatorio()
        setNivelActual(siguienteNivel)
        setTimeout(() => {
          mostrarMensaje(siguienteNivel.pregunta, 5000)
        }, 2000)
        setTitleMessage(siguienteNivel.pregunta)
        setErrores(0)
      } else {
        // Juego terminado
        ganarEstampilla(currentLevel)
        const finalScore = score + 1

        const body = {
          _idActivity,
          approved: true,
          numberOfErrors: errores,
          startedAt,
          endedAt: new Date().toISOString(),
          score: finalScore,
        }
        console.warn('🎉 Juego completado. Enviando progreso:', body)
        submitProgress(body)
        setShowCelebration(true)
        mostrarMensaje('¡Excelente, muy bien hecho!', 2000)
      }
    } else {
      // Opción incorrect
      setErrores(prev => {
        const nuevosErrores = prev + 1

        if (nuevosErrores >= numberOfAttempts) {
          const body = {
            _idActivity,
            approved: false,
            numberOfErrors: nuevosErrores,
            startedAt,
            endedAt: new Date().toISOString(),
            score: score,
          }
          console.warn(`❌ Fallaste en nivel ${currentLevel}. Enviando datos:`, body)
          submitProgress(body)
          if (currentLevel > 0) {
            const nivelAnterior = currentLevel - 1
            perderEstampilla(currentLevel)
            setCurrentLevel(nivelAnterior)
            const reiniciarNivel = generarNivelAleatorio()
            setNivelActual(reiniciarNivel)
            mostrarMensaje('Intentémoslo de nuevo', 3000)

            setTimeout(() => {
              mostrarMensaje(reiniciarNivel.pregunta, 5000)
            }, 3000)
            setTitleMessage(reiniciarNivel.pregunta)
          } else {
            setStartedAt(new Date().toISOString())
            perderEstampilla(currentLevel)
            const reiniciarNivel = generarNivelAleatorio()
            setNivelActual(reiniciarNivel)
            mostrarMensaje('Intentémoslo de nuevo', 3000)
            setTimeout(() => {
              mostrarMensaje(reiniciarNivel.pregunta, 5000)
            }, 3000)
            setTitleMessage(reiniciarNivel.pregunta)
          }
          return 0
        } else {
          if (nuevosErrores % 3 === 0) {
            mostrarMensaje('Intenta de nuevo', 2000)
          }
          return nuevosErrores
        }
      })
    }
  }

  //region PANTALLA
  return (
    <ImageBackground
      source={require('../../../../assets/Actfondos/wallpaper7.png')}
      style={styles.container}
    >
      <View style={{ marginLeft: 46, alignSelf: 'flex-start' }}>
        <Text style={styles.instructions1}>{title}</Text>
      </View>
      <View style={styles.innerContainer}>
        {textMessage && !showCelebration && (
          <View style={styles.contenedorBocina}>
            <Image
              style={styles.bocina}
              source={require('../../../../assets/bocina.png')}
            />
            <Text style={styles.bocinaText}>{textMessage}</Text>
          </View>
        )}
        <View style={styles.contenedorActividad}>
          {!showCelebration ? (
            <>
              <TouchableOpacity
                style={styles.description}
                onPress={() => speak(description)}
              >
                <Text style={styles.txtdescription}>{description}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.touBocina}
                onPress={() => speak(description)}
              >
                <Animatable.Image
                  {...animaciones.bocina}
                  style={styles.bocinaImg}
                  source={require('../../../../assets/bocina.png')}
                />
              </TouchableOpacity>
              <Text style={styles.instructions2}>{titleMessage}</Text>
              {nivelActual &&
                nivelActual.options.map(option => (
                  <TouchableOpacity
                    key={option.id}
                    style={styles.opcionesContainer}
                    onPress={() => handleSelection(option.id)}
                  >
                    <Animatable.View {...animaciones.pulso}>
                      <Image source={option.imagen} style={styles.opcionesImagen} />
                    </Animatable.View>
                  </TouchableOpacity>
                ))}
            </>
          ) : (
            <View style={styles.celebracionContainer}>
              <TouchableOpacity
                onPress={() => navigation.navigate(RP.selection.four)}
              >
                <LottieView
                  source={require('../../../../../src/components/Celebration.json')}
                  autoPlay
                  loop
                  style={{ width: 650, height: 300 }}
                />
                <Animatable.Text
                  animation={'bounceIn'}
                  autoPlay
                  duration={4000}
                  iterationCount={2}
                  style={styles.textoCelebracion}
                >
                  ¡Felicidades Lo lograste!
                </Animatable.Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
        <BlurView intensity={200} style={styles.blurPuntaje}>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate(RP.selection.four)
            }}
          >
            <View>
              <Text style={styles.txtpuntaje}>PUNTAJE</Text>
            </View>
          </TouchableOpacity>
          <View style={styles.viewScore}>
            <Text style={{ fontSize: 40 }}>{score}</Text>
          </View>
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
              <View
                style={{
                  alignSelf: 'flex-end',
                  flexDirection: 'row',
                }}
              >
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
    </ImageBackground>
  )
}

export default Act3S
