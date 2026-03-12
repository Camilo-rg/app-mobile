import { useState, useEffect } from 'react'
import {
  View,
  StyleSheet,
  Image,
  Text,
  ImageBackground,
  TouchableOpacity,
} from 'react-native'
import { BlurView } from 'expo-blur'
import styles from './components/styles'
import * as Animatable from 'react-native-animatable'
import StarSegmented from './components/estrella'
import LottieView from 'lottie-react-native'
import explo from '../../../../components/Celebration.json'
import { RP } from '../../../../utils/constants/routes.constants'
import { ErrorIcon } from '../../../../components/ErrorIcon/ErrorIcon'
import { useActivity } from '../../../../hooks/useActivity'
import { useProgress } from '../../../../hooks/useProgress'
import { PHASES } from '../../../../utils/constants/phases.constants'
import { useSpeech } from '../../../../hooks/useSpeech'

const imageUrls = [
  require('../../../../assets/ActImg/CajaSala.png'), //0** estrella1
  require('../../../../assets/ActImg/CajaEmilio.png'), //1**estrella2
  require('../../../../assets/ActImg/CajaPapa.png'), //2**estrella3
  require('../../../../assets/ActImg/CajaBaño.png'), //3**estrella4
  require('../../../../assets/ActImg/CajaComedor.png'), //***/
  require('../../../../assets/ActImg/CajaAtico.png'), //3**
  require('../../../../assets/ActImg/CajaHabPapas.png'), //3**
  require('../../../../assets/ActImg/CajaJuguetes.png'), //3** estrella5
  require('../../../../assets/ActImg/CajaMama.png'), //3**
  require('../../../../assets/ActImg/CajaSotano.png'), //3** estrella6
  require('../../../../assets/ActImg/CajaCocina.png'), //3**
  require('../../../../assets/ActImg/CajaEscritorio.png'), //3**
]

const imageCategories = {
  Sala: [
    {
      source: require('../../../../assets/ActImg/sala_obj1.png'),
      fragment: false,
    },
    {
      source: require('../../../../assets/ActImg/sala_obj2.png'),
      fragment: false,
    },
    {
      source: require('../../../../assets/ActImg/fragmentoBrazoIzquierdo.png'),
      fragment: true,
    },
  ],
  Emilio: [
    {
      source: require('../../../../assets/ActImg/emilio_obj1.png'),
      fragment: false,
    },
    {
      source: require('../../../../assets/ActImg/emilio_obj2.png'),
      fragment: false,
    },
    {
      source: require('../../../../assets/ActImg/fragmentoPiernaIzquierda.png'),
      fragment: true,
    },
  ],
  Papa: [
    {
      source: require('../../../../assets/ActImg/papa_obj1.png'),
      fragment: false,
    },
    {
      source: require('../../../../assets/ActImg/papa_obj2.png'),
      fragment: false,
    },
    {
      source: require('../../../../assets/ActImg/fragmentoCabeza.png'),
      fragment: true,
    },
  ],
  Bano: [
    {
      source: require('../../../../assets/ActImg/baño_obj1.png'),
      fragment: false,
    },
    {
      source: require('../../../../assets/ActImg/baño_obj2.png'),
      fragment: false,
    },
    {
      source: require('../../../../assets/ActImg/fragmentoBrazoDerecho.png'),
      fragment: true,
    },
  ],
  Juguetes: [
    {
      source: require('../../../../assets/ActImg/juguetes_obj1.png'),
      fragment: false,
    },
    {
      source: require('../../../../assets/ActImg/juguetes_obj2.png'),
      fragment: false,
    },
    {
      source: require('../../../../assets/ActImg/fragmentoPiernaDerecha.png'),
      fragment: true,
    },
  ],
  Sotano: [
    {
      source: require('../../../../assets/ActImg/sotano_obj1.png'),
      fragment: false,
    },
    {
      source: require('../../../../assets/ActImg/sotano_obj2.png'),
      fragment: false,
    },
    {
      source: require('../../../../assets/ActImg/fragmentoCuerpo.png'),
      fragment: true,
    },
  ],
  Atico: [
    {
      source: require('../../../../assets/ActImg/atico_obj1.png'),
      fragment: false,
    },
    {
      source: require('../../../../assets/ActImg/atico_obj2.png'),
      fragment: false,
    },
    {
      source: require('../../../../assets/ActImg/atico_obj2.png'),
      fragment: false,
    },
  ],
  Cocina: [
    {
      source: require('../../../../assets/ActImg/cocina_obj1.png'),
      fragment: false,
    },
    {
      source: require('../../../../assets/ActImg/cocina_obj2.png'),
      fragment: false,
    },
    {
      source: require('../../../../assets/ActImg/cocina_obj3.png'),
      fragment: false,
    },
  ],
  Comedor: [
    {
      source: require('../../../../assets/ActImg/comedor_obj1.png'),
      fragment: false,
    },
    {
      source: require('../../../../assets/ActImg/comedor_obj2.png'),
      fragment: false,
    },
    {
      source: require('../../../../assets/ActImg/comedor_obj3.png'),
      fragment: false,
    },
  ],
  Escritorio: [
    {
      source: require('../../../../assets/ActImg/escri_obj1.png'),
      fragment: false,
    },
    {
      source: require('../../../../assets/ActImg/escri_obj2.png'),
      fragment: false,
    },
    {
      source: require('../../../../assets/ActImg/escri_obj3.png'),
      fragment: false,
    },
  ],
  Habpapas: [
    {
      source: require('../../../../assets/ActImg/habpapas_obj1.png'),
      fragment: false,
    },
    {
      source: require('../../../../assets/ActImg/habpapas_obj2.png'),
      fragment: false,
    },
    {
      source: require('../../../../assets/ActImg/habpapas_obj3.png'),
      fragment: false,
    },
  ],
  Mama: [
    {
      source: require('../../../../assets/ActImg/mama_obj1.png'),
      fragment: false,
    },
    {
      source: require('../../../../assets/ActImg/mama_obj2.png'),
      fragment: false,
    },
    {
      source: require('../../../../assets/ActImg/mama_obj3.png'),
      fragment: false,
    },
  ],
}

const shuffleArray = array => {
  let shuffledArray = [...array]
  for (let i = shuffledArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]]
  }
  return shuffledArray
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
const instru1 = 'Busca en las cajas 5 fragmentos de la estrella.'
const instru2 = 'Vamos, intentalo de nuevo'

const Act5A = ({ navigation }) => {
  const [shuffledImages, setShuffledImages] = useState([])
  const [foundFragments, setFoundFragments] = useState([])
  const [remainingImages, setRemainingImages] = useState([])
  const [selectedImage, setSelectedImage] = useState([])
  const [level, setLevel] = useState(1)
  const [imagesToShow, setImagesToShow] = useState(3)
  const [additionalImages, setAdditionalImages] = useState([])
  const [showCelebration, setShowCelebration] = useState(false)
  const [yellowStampScore, setYellowStampScore] = useState(0)
  const [blueStampScore, setBlueStampScore] = useState(0)
  const [purpleStampScore, setPurpleStampScore] = useState(0)
  const [errores, setErrores] = useState(0)
  const [totalScore, setTotalScore] = useState(0)
  const [startedAt, setStartedAt] = useState(new Date().toISOString())
  const { getActivity } = useActivity()
  const {
    title,
    numberOfAttempts,
    _id: _idActivity,
  } = getActivity(PHASES.association, 5)
  const { loading, submitProgress, data } = useProgress()
  const { speak } = useSpeech(instru1)

  useEffect(() => {
    const shuffled = shuffleArray(imageUrls) // Asumiendo que tienes una lista de imageUrls
    setShuffledImages(shuffled) // Solo tomamos las primeras 12
    setRemainingImages(shuffled.slice(0, imagesToShow)) // Inicialmente, solo se muestran 3 imágenes en el nivel 1
  }, [])

  const obtenerCategoria = selectedImage => {
    switch (selectedImage) {
      case require('../../../../assets/ActImg/CajaSala.png'):
        return 'Sala'
      case require('../../../../assets/ActImg/CajaEmilio.png'):
        return 'Emilio'
      case require('../../../../assets/ActImg/CajaPapa.png'):
        return 'Papa'
      case require('../../../../assets/ActImg/CajaBaño.png'):
        return 'Bano'
      case require('../../../../assets/ActImg/CajaJuguetes.png'):
        return 'Juguetes'
      case require('../../../../assets/ActImg/CajaSotano.png'):
        return 'Sotano'
      case require('../../../../assets/ActImg/CajaAtico.png'):
        return 'Atico'
      case require('../../../../assets/ActImg/CajaCocina.png'):
        return 'Cocina'
      case require('../../../../assets/ActImg/CajaComedor.png'):
        return 'Comedor'
      case require('../../../../assets/ActImg/CajaEscritorio.png'):
        return 'Escritorio'
      case require('../../../../assets/ActImg/CajaHabPapas.png'):
        return 'Habpapas'
      case require('../../../../assets/ActImg/CajaMama.png'):
        return 'Mama'
      default:
        return null
    }
  }

  const handleImagePress = index => {
    const selected = remainingImages[index]
    setSelectedImage(selected)
    console.log(`Imagen seleccionada: ${selected}`)

    const category = obtenerCategoria(selected)
    console.log(`Categoría obtenida: ${category}`)
    if (category) {
      const categoryImages = imageCategories[category]
      const shuffledImages = shuffleArray(categoryImages)
      setAdditionalImages(shuffledImages.slice(0, 3)) // Mostrar 3 imágenes específicas de la categoría
    }

    // No actualizar el puntaje aquí, solo mostrar las imágenes adicionales
    const updatedImages = remainingImages.filter((_, i) => i !== index)
    setRemainingImages(updatedImages)

    if (updatedImages.length === 0) {
      setTimeout(() => {
        advanceLevel()
      }, 0)
    }
  }

  const handleAdditionalImagePress = image => {
    if (image.fragment) {
      const fragmentName = obtenerFragmento(image.source)
      console.log(`Fragmento seleccionado: ${fragmentName}`) // Log para depuración

      // Verificar si el fragmento realmente rellena la estrella
      if (!foundFragments.includes(fragmentName)) {
        setFoundFragments(prev => {
          const updatedFragments = [...prev, fragmentName]
          console.log(`Fragmentos actualizados: ${updatedFragments}`) // Log para verificar los fragmentos

          if (yellowStampScore === 0) {
            setYellowStampScore(1) // Incrementar solo una vez
            setTotalScore(prev => prev + 1)
            console.log(`Puntaje actualizado: ${yellowStampScore}`) // Log para verificar el puntaje
          }
          if (updatedFragments.length === 3 && blueStampScore === 0) {
            setBlueStampScore(1) // Incrementar solo una vez
            setTotalScore(prev => prev + 1)
            console.log(`Puntaje azul actualizado: ${blueStampScore}`) // Log para verificar el puntaje
          }
          if (updatedFragments.length === 6 && purpleStampScore === 0) {
            setPurpleStampScore(1) // Incrementar solo una vez
            setTotalScore(prev => prev + 1)
            console.log(`Puntaje morado actualizado: ${purpleStampScore}`) // Log para verificar el puntaje
          }
          return updatedFragments
        })
      }
      setSelectedImage(null)
      setAdditionalImages([])
    } else {
      console.log('Fragmento incorrecto')
      const newErrores = errores + 1
      setErrores(newErrores)
      if (newErrores >= numberOfAttempts) {
        console.log('Maximo error alcanzado reiniciando..')
        reiniciarNivel()
      }
    }
  }

  const reiniciarNivel = () => {
    // Reiniciar solo el nivel actual
    const body = {
      _idActivity,
      approved: false,
      numberOfErrors: errores,
      startedAt,
      endedAt: new Date().toISOString(),
      score: totalScore,
    }
    console.warn(`❌ Fallaste en nivel ${level}. Enviando datos:`, body)
    submitProgress(body)
    setErrores(0)
    setSelectedImage(null)
    setAdditionalImages([])

    // Recalcular las imágenes disponibles para el nivel actual
    const filteredImages = shuffledImages.filter(imageUrl => {
      const category = obtenerCategoria(imageUrl)
      if (category) {
        const categoryImages = imageCategories[category]
        return !categoryImages.some(
          img =>
            img.fragment && foundFragments.includes(obtenerFragmento(img.source)),
        )
      }
      return true
    })

    // Resetear las imágenes del nivel actual
    if (level === 1) {
      setRemainingImages(filteredImages.slice(0, 3))
    } else if (level === 2) {
      setRemainingImages(filteredImages.slice(0, 6))
    } else if (level === 3) {
      setRemainingImages(filteredImages.slice(0, 12))
    }
  }

  const obtenerFragmento = imageSource => {
    console.log(`Obteniendo fragmento para: ${imageSource}`)
    switch (imageSource) {
      case require('../../../../assets/ActImg/fragmentoCabeza.png'):
        return 'head'
      case require('../../../../assets/ActImg/fragmentoBrazoIzquierdo.png'):
        return 'left-arm'
      case require('../../../../assets/ActImg/fragmentoBrazoDerecho.png'):
        return 'right-arm'
      case require('../../../../assets/ActImg/fragmentoCuerpo.png'):
        return 'body'
      case require('../../../../assets/ActImg/fragmentoPiernaIzquierda.png'):
        return 'left-leg'
      case require('../../../../assets/ActImg/fragmentoPiernaDerecha.png'):
        return 'right-leg'
      default:
        console.log('No se encontró fragmento')
        return null
    }
  }
  //region AdvanceLevel
  const advanceLevel = () => {
    // Filtra las cajas con fragmentos ya encontrados usando shuffledImages
    const filteredImages = shuffledImages.filter(imageUrl => {
      const category = obtenerCategoria(imageUrl)
      if (category) {
        const categoryImages = imageCategories[category]
        return !categoryImages.some(
          img =>
            img.fragment && foundFragments.includes(obtenerFragmento(img.source)),
        )
      }
      return true
    })

    if (level === 1) {
      setLevel(2)
      setImagesToShow(6)
      setRemainingImages(filteredImages.slice(0, 6))
      setErrores(0) // Resetear errores al cambiar nivel
    } else if (level === 2) {
      setLevel(3)
      setImagesToShow(12)
      setRemainingImages(filteredImages.slice(0, 12))
      setErrores(0) // Resetear errores al cambiar nivel
    } else {
      console.log('¡Felicidades! Has completado todos los niveles.')
      const reshuffledImages = shuffleArray(filteredImages)
      setRemainingImages(
        reshuffledImages.slice(0, Math.min(12, filteredImages.length)),
      )
      setErrores(0)
    }
  }

  useEffect(() => {
    setRemainingImages(prev =>
      prev.filter(imageUrl => {
        const category = obtenerCategoria(imageUrl)
        if (category) {
          const categoryImages = imageCategories[category]
          return !categoryImages.some(
            img =>
              img.fragment && foundFragments.includes(obtenerFragmento(img.source)),
          )
        }
        return true
      }),
    )
  }, [foundFragments])

  useEffect(() => {
    if (foundFragments.length === 6 && !showCelebration) {
      const body = {
        _idActivity,
        approved: true,
        numberOfErrors: errores,
        startedAt,
        endedAt: new Date().toISOString(),
        score: totalScore,
      }
      console.warn('🎉 Juego completado. Enviando progreso:', body)
      submitProgress(body)
      setShowCelebration(true)
    }
  }, [foundFragments, showCelebration])

  //region PANTALLA
  return (
    <ImageBackground
      source={require('../../../../assets/Actfondos/wallpaper3.png')}
      style={styles.container}
    >
      <View style={{ marginLeft: 40, alignSelf: 'flex-start' }}>
        <Text style={styles.instructions1}>{title}</Text>
      </View>
      <View style={styles.innerContainer}>
        <View id='Contenedor actividad' style={styles.contenedorActividad}>
          <View id='izquierdo' style={{ flex: 1 }}>
            <View style={styles.viewInstru2}>
              <Text style={{ fontWeight: 'bold', fontSize: 18, marginLeft: 13 }}>
                {instru1}
              </Text>
              <TouchableOpacity onPress={() => speak(instru1)}>
                <View style={styles.bocinaWrapper}>
                  <Animatable.Image
                    {...animaciones.bocina}
                    source={require('../../../../assets/bocina.png')}
                    style={styles.imageBocina}
                  />
                </View>
              </TouchableOpacity>
            </View>
            <View
              style={{
                flex: 1,
                //borderWidth: 1,
                flexDirection: 'row',
              }}
            >
              <View
                style={{
                  flex: 1,
                  flexWrap: 'wrap',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginTop: 20,
                }}
              >
                {remainingImages.map((imageUrl, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => handleImagePress(index)}
                    style={styles.imageContainer}
                  >
                    <Image source={imageUrl} style={styles.image} />
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
          <View
            id='derecho '
            style={{
              flex: 0.5,
            }}
          >
            <View id='imgseleccion' style={{ flex: 1, alignItems: 'center' }}>
              {selectedImage ? (
                <>
                  <Image
                    source={selectedImage}
                    style={{
                      width: '45%',
                      height: '45%',
                      margin: '5%',
                      resizeMode: 'contain',
                    }}
                  />
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-around',
                      marginTop: 10,
                    }}
                  >
                    {additionalImages.map((img, idx) => (
                      <TouchableOpacity
                        key={idx}
                        onPress={() => handleAdditionalImagePress(img)}
                      >
                        <Image
                          source={img.source}
                          style={{
                            width: 50,
                            height: 50,
                            resizeMode: 'contain',
                            margin: 10,
                          }}
                        />
                      </TouchableOpacity>
                    ))}
                  </View>
                </>
              ) : (
                <Text>No se han seleccionado cajas.</Text>
              )}
            </View>
            <View
              style={{
                //borderWidth: 1,
                flex: 0.8,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <StarSegmented foundFragments={foundFragments} />
            </View>
          </View>
        </View>
        <BlurView intensity={200} style={styles.blurPuntaje}>
          <View>
            <Text style={styles.txtpuntaje}>PUNTAJE</Text>
          </View>
          <View style={styles.viewScore}>
            <Text style={{ fontSize: 40 }}>{totalScore}</Text>
          </View>
          <View style={{ flexDirection: 'row' }}>
            <View>
              <Animatable.Image
                {...(yellowStampScore > 0 ? animaciones.rotar : {})}
                style={[
                  styles.estampillas,
                  { opacity: yellowStampScore > 0 ? 1 : 0.3 },
                ]}
                source={require('../../../../assets/estampillas/estampillaAmarilla.png')}
              />
            </View>
            <View style={{ alignSelf: 'flex-end', flexDirection: 'row' }}>
              <Text style={styles.txtPuntajeInterno}> x </Text>
              <Text style={styles.txtPuntajeInterno}>{yellowStampScore}</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row' }}>
            <View>
              <Animatable.Image
                {...(blueStampScore > 0 ? animaciones.rotar : {})}
                style={[
                  styles.estampillas,
                  { opacity: blueStampScore > 0 ? 1 : 0.3 },
                ]}
                source={require('../../../../assets/estampillas/estampillaAzul.png')}
              />
            </View>
            <View style={{ alignSelf: 'flex-end', flexDirection: 'row' }}>
              <Text style={styles.txtPuntajeInterno}> x </Text>
              <Text style={styles.txtPuntajeInterno}>{blueStampScore}</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row' }}>
            <View>
              <Animatable.Image
                {...(purpleStampScore > 0 ? animaciones.rotar : {})}
                style={[
                  styles.estampillas,
                  { opacity: purpleStampScore > 0 ? 1 : 0.3 },
                ]}
                source={require('../../../../assets/estampillas/estampillaMorada.png')}
              />
            </View>
            <View style={{ alignSelf: 'flex-end', flexDirection: 'row' }}>
              <Text style={styles.txtPuntajeInterno}> x </Text>
              <Text style={styles.txtPuntajeInterno}>{purpleStampScore}</Text>
            </View>
          </View>
          <ErrorIcon
            style={styles.errorIcon}
            textStyle={styles.errorText}
            errorText={`${errores}/${numberOfAttempts}`}
          />
        </BlurView>
      </View>
      <View style={{ alignSelf: 'flex-end' }}></View>

      {showCelebration && (
        <View style={styles.celebrationContainer}>
          <TouchableOpacity
            style={StyleSheet.absoluteFill}
            onPress={() => navigation.navigate(RP.phases)}
          >
            <BlurView intensity={100} style={StyleSheet.absoluteFill}>
              <LottieView
                source={explo}
                autoPlay
                loop
                style={{
                  width: 800,
                  height: 500,
                  position: 'obsolute',
                }}
              />
              <Animatable.Text
                animation='rubberBand'
                duration={4000}
                iterationCount={3}
                style={styles.congratsText}
              >
                ¡Felicidades
              </Animatable.Text>
              <Animatable.Text
                animation='rubberBand'
                duration={4000}
                iterationCount={3}
                style={styles.subText}
              >
                Lo lograste!
              </Animatable.Text>
            </BlurView>
          </TouchableOpacity>
        </View>
      )}
    </ImageBackground>
  )
}

export default Act5A
