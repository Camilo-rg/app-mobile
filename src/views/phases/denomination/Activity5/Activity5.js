import { useState, useEffect } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Alert,
  ImageBackground,
  StatusBar,
  StyleSheet,
} from 'react-native'
import * as Speech from 'expo-speech'
import { BlurView } from 'expo-blur'
import * as Animatable from 'react-native-animatable'
import congratulationAnimation from '../../../../../src/components/Celebration.json'
import { RP } from '../../../../utils/constants/routes.constants'
import { ErrorIcon } from '../../../../components/ErrorIcon/ErrorIcon'
import styles from './components/styles'
import LottieView from 'lottie-react-native'
import { useActivity } from '../../../../hooks/useActivity'
import { useProgress } from '../../../../hooks/useProgress'
import { PHASES } from '../../../../utils/constants/phases.constants'

const frutilla = require('../../../../assets/ActImg/frutilla.png')
const banana = require('../../../../assets/ActImg/banana.png')
const limon = require('../../../../assets/ActImg/limon.png')
const uva = require('../../../../assets/ActImg/uva.png')
const manzana = require('../../../../assets/ActImg/manzana.png')
const pera = require('../../../../assets/ActImg/pera.png')
const mesa = require('../../../../assets/ActImg/mesa2.png')

const Opcion = ({
  titulo,
  opciones,
  onSeleccionar,
  seleccionCorrecta,
  seleccion,
  nivel,
}) => {
  const [mostrarOpciones, setMostrarOpciones] = useState(true)

  useEffect(() => {
    setMostrarOpciones(true) // Resetea al cambiar de nivel
  }, [nivel])

  const manejarSeleccion = opcion => {
    onSeleccionar(opcion)
    if (opcion === seleccionCorrecta) {
      setMostrarOpciones(false) // Oculta opciones incorrectas si es correcta
    } else {
      setMostrarOpciones(true) // Muestra todas las opciones si es incorrecta
    }
  }

  return (
    <View style={styles.opcion}>
      <TouchableOpacity
        onPress={() =>
          Speech.speak(titulo, {
            language: 'es-ES',
            voice: 'es-es-x-ana#female_2-local',
            rate: 1.8,
            pitch: 1,
            volume: 1,
          })
        }
        style={styles.bocinaContainer}
      >
        <Text style={styles.titulo}>🔊 {titulo}</Text>
      </TouchableOpacity>
      <View style={styles.opcionesGrid}>
        {opciones.map((opcion, index) => {
          const esOpcionIncorrecta = !mostrarOpciones && opcion !== seleccionCorrecta
          const estaDeshabilitado = esOpcionIncorrecta

          return (
            <TouchableOpacity
              key={index}
              style={[
                styles.botonOpcion,
                seleccion === opcion && opcion === seleccionCorrecta
                  ? styles.opcionCorrecta
                  : null,
                seleccion === opcion && opcion !== seleccionCorrecta
                  ? styles.opcionIncorrecta
                  : null,
                esOpcionIncorrecta ? styles.opcionOculta : null,
              ]}
              onPress={() => manejarSeleccion(opcion)}
              disabled={estaDeshabilitado}
              pointerEvents={estaDeshabilitado ? 'none' : 'auto'}
            >
              <Text style={styles.opcionTexto}>{opcion}</Text>
            </TouchableOpacity>
          )
        })}
      </View>
    </View>
  )
}

const animaciones = {
  animation: 'rotate',
  duration: 3000,
  easing: 'linear',
  iterationCount: 'infinite',
}

// Componente principal de la actividad
const Act5D = ({ navigation }) => {
  const [nivel, setNivel] = useState(1)
  const [errores, setErrores] = useState(0)
  const [showCongratulations, setShowCongratulations] = useState(false)

  const [objeto, setObjeto] = useState({
    imagen: frutilla,
    nombre: 'Dulce',
    color: 'Rojo',
    categoria: 'Fruta',
    posicion: 'Arriba',
  })
  const [selecciones, setSelecciones] = useState({
    nombre: null,
    color: null,
    categoria: null,
    posicion: null,
  })
  const [estampillas, setEstampillas] = useState({
    amarilla: 0,
    azul: 0,
    morada: 0,
  })
  const [score, setScore] = useState(0)
  const [startedAt, setStartedAt] = useState(new Date().toISOString())
  const { getActivity } = useActivity()
  const {
    title,
    description,
    numberOfAttempts,
    _id: _idActivity,
  } = getActivity(PHASES.denomination, 5)
  const { submitProgress } = useProgress()

  const puntajeTotal = estampillas.amarilla + estampillas.azul + estampillas.morada

  useEffect(() => {
    iniciarActividad()
  }, [])

  useEffect(() => {
    setSelecciones({
      nombre: null,
      color: null,
      categoria: null,
      posicion: null,
    })
  }, [nivel])

  const iniciarActividad = () => {
    Speech.speak('Bienvenido, preciona las bocinas y seleciona correctamente.', {
      language: 'es-ES',
      voice: 'es-es-x-ana#female_2-local',
      pitch: 1,
      rate: 1.0,
    })
  }

  const manejarOpcionSeleccionada = (categoria, seleccion) => {
    const esCorrecto = verificarRespuesta(categoria, seleccion)

    setSelecciones(prev => {
      const nuevasSelecciones = { ...prev, [categoria]: seleccion }

      // Verificar si todas las respuestas son correctas después de actualizar el estado
      if (
        esCorrecto &&
        Object.keys(nuevasSelecciones).every(
          key => nuevasSelecciones[key] === objeto[key],
        )
      ) {
        console.log('Nivel actual: ', nivel)
        avanzarNivel()
      } else if (!esCorrecto) {
        const nuevosErrores = errores + 1
        setErrores(nuevosErrores)
        if (nuevosErrores >= numberOfAttempts) {
          const body = {
            _idActivity,
            approved: false,
            numberOfErrors: nuevosErrores,
            startedAt,
            endedAt: new Date().toISOString(),
            score: puntajeTotal,
          }
          console.warn(
            '❌ Intento fallido en denominación 5. Enviando progreso:',
            body,
          )
          submitProgress(body)
          reiniciarNivel()
        }
      }

      return nuevasSelecciones
    })
  }
  const verificarRespuesta = (categoria, seleccion) => {
    return objeto[categoria] === seleccion
  }

  const reiniciarNivel = () => {
    if (nivel === 1) {
      setErrores(0)

      setSelecciones({
        nombre: null,
        color: null,
        categoria: null,
        posicion: null,
      })
      cambiarObjeto()
    } else {
      setNivel(prev => prev - 1)
      setErrores(0)
      setSelecciones({
        nombre: null,
        color: null,
        categoria: null,
        posicion: null,
      })
      cambiarObjeto()
    }
  }

  const avanzarNivel = () => {
    if (nivel === 1) {
      setEstampillas(prev => ({ ...prev, amarilla: 1 }))
    } else if (nivel === 3) {
      setEstampillas(prev => ({ ...prev, azul: 1 }))
    } else if (nivel === 5) {
      // Nivel 5 completado = Actividad completa
      setEstampillas(prev => ({ ...prev, morada: 1 }))
      const puntajeTotalFinal = 3

      const body = {
        _idActivity,
        approved: true,
        numberOfErrors: errores, // errores del intento actual
        startedAt,
        endedAt: new Date().toISOString(),
        score: puntajeTotalFinal,
      }
      console.warn(
        '🎉 Actividad denominación 5 completada. Enviando progreso:',
        body,
      )
      submitProgress(body)
      setShowCongratulations(true)
      return
    }

    setNivel(prev => prev + 1)
    setErrores(0)
    cambiarObjeto()
  }

  const cambiarObjeto = () => {
    const nuevosObjetos = [
      {
        nombre: 'Ácido',
        color: 'Verde',
        categoria: 'Fruta',
        posicion: 'Derecha',
        imagen: limon,
      },
      {
        nombre: 'Ácido',
        color: 'Verde',
        categoria: 'Fruta',
        posicion: 'Abajo',
        imagen: limon,
      },
      {
        nombre: 'Dulce',
        color: 'Amarillo',
        categoria: 'Fruta',
        posicion: 'Arriba',
        imagen: banana,
      },
      {
        nombre: 'Dulce',
        color: 'Rojo',
        categoria: 'Fruta',
        posicion: 'Izquierda',
        imagen: manzana,
      },
      {
        nombre: 'Ácido',
        color: 'Verde',
        categoria: 'Fruta',
        posicion: 'Arriba',
        imagen: limon,
      },
      {
        nombre: 'Dulce',
        color: 'Purpura',
        categoria: 'Fruta',
        posicion: 'Derecha',
        imagen: uva,
      },
      {
        nombre: 'Dulce',
        color: 'Verde',
        categoria: 'Fruta',
        posicion: 'Abajo',
        imagen: pera,
      },
      {
        nombre: 'Dulce',
        color: 'Verde',
        categoria: 'Fruta',
        posicion: 'Derecha',
        imagen: pera,
      },
      {
        nombre: 'Dulce',
        color: 'Purpura',
        categoria: 'Fruta',
        posicion: 'Abajo',
        imagen: uva,
      },
      {
        nombre: 'Dulce',
        color: 'Amarillo',
        categoria: 'Fruta',
        posicion: 'Izquierda',
        imagen: banana,
      },
      {
        nombre: 'Dulce',
        color: 'Purpura',
        categoria: 'Fruta',
        posicion: 'Izquierda',
        imagen: uva,
      },
      {
        nombre: 'Dulce',
        color: 'Purpura',
        categoria: 'Fruta',
        posicion: 'Derecha',
        imagen: uva,
      },
      {
        nombre: 'Dulce',
        color: 'Rojo',
        categoria: 'Fruta',
        posicion: 'Arriba',
        imagen: manzana,
      },
      {
        nombre: 'Ácido',
        color: 'Verde',
        categoria: 'Fruta',
        posicion: 'Izquierda',
        imagen: limon,
      },
      {
        nombre: 'Dulce',
        color: 'Rojo',
        categoria: 'Fruta',
        posicion: 'Derecha',
        imagen: manzana,
      },
      {
        nombre: 'Dulce',
        color: 'Rojo',
        categoria: 'Fruta',
        posicion: 'Abajo',
        imagen: manzana,
      },
      {
        nombre: 'Dulce',
        color: 'Verde',
        categoria: 'Fruta',
        posicion: 'Arriba',
        imagen: pera,
      },
      {
        nombre: 'Dulce',
        color: 'Amarillo',
        categoria: 'Fruta',
        posicion: 'Abajo',
        imagen: banana,
      },
      {
        nombre: 'Dulce',
        color: 'Verde',
        categoria: 'Fruta',
        posicion: 'Izquierda',
        imagen: pera,
      },
      {
        nombre: 'Dulce',
        color: 'Amarillo',
        categoria: 'Fruta',
        posicion: 'Derecha',
        imagen: banana,
      },
    ]
    const nuevoObjeto =
      nuevosObjetos[Math.floor(Math.random() * nuevosObjetos.length)]
    setObjeto(nuevoObjeto)
    setSelecciones({
      nombre: null,
      color: null,
      categoria: null,
      posicion: null,
    })
  }

  //region PANTALLA
  return (
    <ImageBackground
      source={require('../../../../assets/Actfondos/wallpaper5.png')}
      style={styles.container}
    >
      <StatusBar hidden={true} />
      <View
        style={{
          marginLeft: 40,
          alignSelf: 'flex-start',
        }}
      >
        <Text style={styles.nameActi}>{title}</Text>
      </View>
      <View style={styles.innerContainer}>
        <View style={styles.contenedorActividad}>
          <Text style={styles.instrucciones}>
            Presiona el bocina debajo, luego de escuchar la pregunta, escoge cual es
            la opcion que describe el objeto que se encuentra arriba.
          </Text>
          <View style={styles.tableContainer}>
            <Image source={mesa} style={styles.mesa} />
            <Image
              source={objeto.imagen}
              style={[styles.objeto, posicionStyles[objeto.posicion]]}
            />
          </View>
          <View style={styles.opcionesContainer}>
            <Opcion
              titulo='¿Cuál es su sabor?'
              opciones={['Dulce', 'Amargo', 'Salado', 'Ácido']}
              onSeleccionar={seleccion =>
                manejarOpcionSeleccionada('nombre', seleccion)
              }
              categoria='nombre'
              seleccionCorrecta={objeto.nombre}
              seleccion={selecciones.nombre}
              nivel={nivel}
            />
            <Opcion
              titulo='¿Qué es?'
              opciones={['Color', 'Animal', 'Fruta', 'Ropa']}
              onSeleccionar={seleccion =>
                manejarOpcionSeleccionada('categoria', seleccion)
              }
              categoria='categoria'
              seleccionCorrecta={objeto.categoria}
              seleccion={selecciones.categoria}
              nivel={nivel}
            />
            <Opcion
              titulo='¿De qué color es?'
              opciones={['Purpura', 'Amarillo', 'Rojo', 'Verde']}
              onSeleccionar={seleccion =>
                manejarOpcionSeleccionada('color', seleccion)
              }
              categoria='color'
              seleccionCorrecta={objeto.color}
              seleccion={selecciones.color}
              nivel={nivel}
            />
            <Opcion
              titulo='¿Donde esta?'
              opciones={['Arriba', 'Abajo', 'Derecha', 'Izquierda']}
              onSeleccionar={seleccion =>
                manejarOpcionSeleccionada('posicion', seleccion)
              }
              categoria='posicion'
              seleccionCorrecta={objeto.posicion}
              seleccion={selecciones.posicion}
              nivel={nivel}
            />
          </View>
          {showCongratulations && (
            <BlurView intensity={180} style={StyleSheet.absoluteFill}>
              <TouchableOpacity
                style={StyleSheet.absoluteFill}
                onPress={() => navigation.navigate(RP.phases)}
              >
                <Animatable.View
                  animation='zoomIn'
                  duration={1500}
                  style={styles.congratulationsContainer}
                >
                  <LottieView
                    source={congratulationAnimation}
                    autoPlay
                    loop
                    style={styles.lottieAnimation}
                  />
                  <Animatable.Text
                    animation='pulse'
                    iterationCount='infinite'
                    style={styles.congratulationsText}
                  >
                    🎉 ¡FELICITACIONES, LO LOGRASTE! 🎉
                  </Animatable.Text>
                </Animatable.View>
              </TouchableOpacity>
            </BlurView>
          )}
        </View>
        <BlurView intensity={160} style={styles.blurPuntaje}>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate(RP.phases)
            }}
          >
            <View>
              <Text style={[styles.txtpuntaje]}>PUNTAJE</Text>
            </View>
          </TouchableOpacity>
          <View style={styles.viewScore}>
            <Text style={{ fontSize: 40 }}>{puntajeTotal}</Text>
          </View>
          <View style={{ flexDirection: 'row' }}>
            <View>
              <Animatable.Image
                {...(estampillas.amarilla > 0 ? animaciones : {})}
                style={[
                  styles.estampillas,
                  {
                    opacity: estampillas.amarilla > 0 ? 1 : 0.3,
                  },
                ]}
                source={require('../../../../assets/estampillas/estampillaAmarilla.png')}
              />
            </View>
            <View style={{ alignSelf: 'flex-end', flexDirection: 'row' }}>
              <Text style={styles.txtPuntajeInterno}> x </Text>
              <Text style={styles.txtPuntajeInterno}>{estampillas.amarilla}</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row' }}>
            <View>
              <Animatable.Image
                {...(estampillas.azul > 0 ? animaciones : {})}
                style={[
                  styles.estampillas,
                  {
                    opacity: estampillas.azul > 0 ? 1 : 0.3,
                  },
                ]}
                source={require('../../../../assets/estampillas/estampillaAzul.png')}
              />
            </View>
            <View style={{ alignSelf: 'flex-end', flexDirection: 'row' }}>
              <Text style={styles.txtPuntajeInterno}> x </Text>
              <Text style={styles.txtPuntajeInterno}>{estampillas.azul}</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row' }}>
            <View>
              <Animatable.Image
                {...(estampillas.morada > 0 ? animaciones : {})}
                style={[
                  styles.estampillas,
                  {
                    opacity: estampillas.morada > 0 ? 1 : 0.3,
                  },
                ]}
                source={require('../../../../assets/estampillas/estampillaMorada.png')}
              />
            </View>
            <View style={{ alignSelf: 'flex-end', flexDirection: 'row' }}>
              <Text style={styles.txtPuntajeInterno}> x </Text>
              <Text style={styles.txtPuntajeInterno}>{estampillas.morada}</Text>
            </View>
          </View>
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

const posicionStyles = {
  Arriba: { position: 'absolute', top: -20, left: '7%' },
  Abajo: { position: 'absolute', bottom: 0, left: '7%' },
  Izquierda: { position: 'absolute', left: -30, top: '40%' },
  Derecha: { position: 'absolute', right: -30, top: '40%' },
}

export default Act5D
