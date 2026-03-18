import { useState, useEffect } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ImageBackground,
  StatusBar,
  StyleSheet,
} from 'react-native'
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
import { useSpeech } from '../../../../hooks/useSpeech'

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
  nivel,
  speak,
}) => {
  const [mostrarOpciones, setMostrarOpciones] = useState(true)
  const [seleccionLocal, setSelecionLocal] = useState(null)
  const [tocadaIncorrecta, setTocadaIncorrecta] = useState(null)

  useEffect(() => {
    setMostrarOpciones(true) // Resetea al cambiar de nivel
    setSelecionLocal(null)
    setTocadaIncorrecta(null)
  }, [nivel])

  const manejarSeleccion = opcion => {
    setSelecionLocal(opcion)
    onSeleccionar(opcion)
    if (opcion === seleccionCorrecta) {
      setMostrarOpciones(false) // Oculta opciones incorrectas si es correcta
      setTocadaIncorrecta(null)
    } else {
      setMostrarOpciones(true) // Muestra todas las opciones si es incorrecta
      setTocadaIncorrecta(opcion)
      //setTimeout(() => setTocadaIncorrecta(null), 800)  // ← quitar rojo después de 800ms
    }
  }

  return (
    <View style={styles.opcion}>
      <TouchableOpacity onPress={() => speak(titulo)} style={styles.bocinaContainer}>
        <Text style={styles.titulo}>🔊 {titulo}</Text>
      </TouchableOpacity>
      <View style={styles.opcionesGrid}>
        {opciones.map((opcion, index) => {
          const esCorrecta =
            seleccionLocal === opcion && opcion === seleccionCorrecta
          const esIncorrecta = !mostrarOpciones && opcion !== seleccionCorrecta
          const estaDeshabilitado = esIncorrecta

          return (
            <TouchableOpacity
              key={index}
              onPress={() => manejarSeleccion(opcion)}
              disabled={estaDeshabilitado}
              pointerEvents={estaDeshabilitado ? 'none' : 'auto'}
              style={[
                styles.botonOpcion,
                esCorrecta && styles.opcionCorrecta,
                tocadaIncorrecta === opcion && styles.opcionIncorrecta,
                esIncorrecta && { opacity: 0.15 },
              ]}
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

//region ACT5D
const Act5D = ({ navigation }) => {
  const [nivel, setNivel] = useState(1)
  const [errores, setErrores] = useState(0)
  const [showCongratulations, setShowCongratulations] = useState(false)
  const [resetKey, setResetKey] = useState(0)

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
    description: rawDescription,
    numberOfAttempts,
    _id: _idActivity,
  } = getActivity(PHASES.denomination, 5)
  const { submitProgress } = useProgress()
  const description = Array.isArray(rawDescription)
    ? rawDescription[0]
    : rawDescription
  const { speak } = useSpeech(description)

  const puntajeTotal = estampillas.amarilla + estampillas.azul + estampillas.morada

  useEffect(() => {
    setSelecciones({
      nombre: null,
      color: null,
      categoria: null,
      posicion: null,
    })
  }, [nivel])

  const manejarOpcionSeleccionada = (categoria, seleccion) => {
    const esCorrecto = verificarRespuesta(categoria, seleccion)

    const nuevasSelecciones = { ...selecciones, [categoria]: seleccion }
    setSelecciones(nuevasSelecciones)

    if (esCorrecto) {
      const todasCorrectas = Object.keys(nuevasSelecciones).every(
        key => nuevasSelecciones[key] === objeto[key],
      )
      if (todasCorrectas) {
        avanzarNivel()
      }
    } else {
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
  }

  const verificarRespuesta = (categoria, seleccion) => {
    return objeto[categoria] === seleccion
  }

  const reiniciarNivel = () => {
    setResetKey(prev => prev + 1)
    setErrores(0)
    setSelecciones({ nombre: null, color: null, categoria: null, posicion: null })
    if (nivel === 1) {
      cambiarObjeto()
    } else {
      setNivel(prev => prev - 1)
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
          <Text style={styles.instrucciones}>{description}</Text>
          <View style={styles.tableContainer}>
            <Image source={mesa} style={styles.mesa} />
            <Image
              source={objeto.imagen}
              style={[styles.objeto, posicionStyles[objeto.posicion]]}
            />
          </View>
          <View style={styles.opcionesContainer}>
            <Opcion
              key={`nombre-${nivel}-${resetKey}`}
              titulo='¿Cuál es su sabor?'
              opciones={['Dulce', 'Amargo', 'Salado', 'Ácido']}
              onSeleccionar={seleccion =>
                manejarOpcionSeleccionada('nombre', seleccion)
              }
              categoria='nombre'
              seleccionCorrecta={objeto.nombre}
              seleccion={selecciones.nombre}
              nivel={nivel}
              speak={speak}
            />
            <Opcion
              key={`categoria-${nivel}-${resetKey}`}
              titulo='¿Qué es?'
              opciones={['Color', 'Animal', 'Fruta', 'Ropa']}
              onSeleccionar={seleccion =>
                manejarOpcionSeleccionada('categoria', seleccion)
              }
              categoria='categoria'
              seleccionCorrecta={objeto.categoria}
              seleccion={selecciones.categoria}
              nivel={nivel}
              speak={speak}
            />
            <Opcion
              key={`color-${nivel}-${resetKey}`}
              titulo='¿De qué color es?'
              opciones={['Purpura', 'Amarillo', 'Rojo', 'Verde']}
              onSeleccionar={seleccion =>
                manejarOpcionSeleccionada('color', seleccion)
              }
              categoria='color'
              seleccionCorrecta={objeto.color}
              seleccion={selecciones.color}
              nivel={nivel}
              speak={speak}
            />
            <Opcion
              key={`posicion-${nivel}-${resetKey}`}
              titulo='¿Donde esta?'
              opciones={['Arriba', 'Abajo', 'Derecha', 'Izquierda']}
              onSeleccionar={seleccion =>
                manejarOpcionSeleccionada('posicion', seleccion)
              }
              categoria='posicion'
              seleccionCorrecta={objeto.posicion}
              seleccion={selecciones.posicion}
              nivel={nivel}
              speak={speak}
            />
          </View>
          <TouchableOpacity
            style={styles.bocinaImg}
            onPress={() => speak(description)}
          >
            <Animatable.Image
              {...animaciones.bocina}
              style={styles.bocinaImg}
              source={require('../../../../assets/bocina2.png')}
            />
          </TouchableOpacity>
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
                {...(estampillas.amarilla > 0 ? animaciones.rotar : {})}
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
                {...(estampillas.azul > 0 ? animaciones.rotar : {})}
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
                {...(estampillas.morada > 0 ? animaciones.rotar : {})}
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
