import React, { useRef, useState, useEffect } from 'react'
import {
    View,
    StyleSheet,
    Image,
    Text,
    ImageBackground,
    TouchableOpacity,
} from 'react-native'
import { useFonts } from 'expo-font'
import * as ScreenOrientation from 'expo-screen-orientation'
import { BlurView } from 'expo-blur'
import * as Animatable from 'react-native-animatable'
import * as Speech from 'expo-speech'
import LottieView from 'lottie-react-native'

const wait = async time => {
    await new Promise(resolve => setTimeout(resolve, time))
}

const speak = message => {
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
//region Celebration
const CelebrationPage = ({ navigation }) => {
    //const navigation = useNavigation();
    return (
        <TouchableOpacity
            style={StyleSheet.absoluteFill}
            onPress={() => navigation.navigate('Actividad2G')}
        >
            <View style={styles.celebrationContainer}>
                <LottieView
                    source={require('../../../component/Celebration.json')}
                    autoPlay
                    loop
                    style={styles.celebrationAnimation}
                />

                <Text style={styles.congratsText}>¡Felicidades!</Text>
                <Text style={styles.subText}>¡Lo lograste, campeón!</Text>
            </View>
        </TouchableOpacity>
    )
}
const getRandom = range => {
    return Math.floor(Math.random() * range)
}
//region BuilDescription
const BuildAsociativeDescriptionGame = ({
    config,
    onSelect,
    enableWelcome = false,
}) => {
    const [isDisabled, setIsDisabled] = useState(false)
    const [object, setObject] = useState({ id: null, question: '', image: null })
    const [selectedImages, setSelectedImages] = useState([])

    const giveWelcome = async () => {
        await speak(
            '¡Bienvenido! Selecciona la imagen que responde a cada pregunta. ¡Buena suerte y diviértete!'
        )
    }

    const explainQuestion = async () => {
        await speak(object.question)
    }

    const initialSounds = async () => {
        enableWelcome && (await giveWelcome())
        await wait(500)
        await explainQuestion()
    }

    const chooseCorrect = () => {
        if (!Array.isArray(config.objects) || !config) return
        const randomIndex = getRandom(config.objects.length)
        const randomChoosedItem = config.objects[randomIndex]
        setObject(randomChoosedItem)
    }

    const handlePickImage = id => {
        console.log('Imagen tocada:', id)
        console.log('Estado isDisabled :', isDisabled)
        console.log('Validando selección:', id, 'vs', object.id)
        Speech.stop()
        if (isDisabled || selectedImages.includes(id)) {
            console.log(
                'Interacción bloqueada por isDisabled o imagen ya seleccionada.'
            )
            return
        }
        console.log('Procesando selección para ID:', id)
        setIsDisabled(true)

        if (id !== object.id) {
            console.log('Respuesta incorrecta.')
            onSelect(false)
            setIsDisabled(false)
            return
        }
        console.log('Respuesta correcta.')
        setSelectedImages([...selectedImages, id])
        onSelect(true, id)
        setTimeout(() => setIsDisabled(false), 1000)
    }

    const build = async () => {
        await chooseCorrect()
        await initialSounds()
        setIsDisabled(false)
    }

    useEffect(() => {
        console.log('Ejecutando build.....')
        build()
        return () => {
            setSelectedImages([])
        }
    }, [config])

    return (
        <View style={styles.questionContainer}>
            <View
                style={{
                    width: '80%',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <Text style={styles.question}>{object.question}</Text>
            </View>
            <View style={styles.imageContainer}>
                {config &&
                    Array.isArray(config.objects) &&
                    config.objects.map((current, index) => (
                        <TouchableOpacity
                            key={index}
                            onPress={() => handlePickImage(current.id)}
                        >
                            <Image
                                source={current.image}
                                style={[
                                    styles.imageOption,
                                    selectedImages.includes(current.id) &&
                                        styles.disabledImage,
                                ]}
                            />
                        </TouchableOpacity>
                    ))}
            </View>
        </View>
    )
}
//region BuilAsociative
const BuildAsociativeImagesGame = ({ config, onWin, onSelect, onIncorrect }) => {
    const [leftImages, setLeftImages] = useState([])
    const [rigthImages, setRightImages] = useState([])
    const [correctAsociation, setCorrectAsociation] = useState({})
    const [correctAsociationImage, setCorrectAsociationImage] = useState()
    const [selectedImages, setSelectedImages] = useState([])

    const getImagesArrayAndSort = () => {
        const newImagesArray = config.asociations
            .map(c => c.images.map(image => ({ id: c.id, image })))
            .flat()
            .sort(() => Math.random() - 0.5)

        const midle = Math.floor(newImagesArray.length / 2)

        setLeftImages(newImagesArray.slice(0, midle))
        setRightImages(newImagesArray.slice(midle, newImagesArray.length))
    }

    const chooseCorrectAsociation = () => {
        const imagesRepertory = [leftImages, rigthImages]
        const randomChoosedIndex = getRandom(imagesRepertory.length)
        const choosedAsociation = config.asociations[randomChoosedIndex]
        const choosedRepresentativeImage = choosedAsociation.placeImage
        setCorrectAsociationImage(choosedRepresentativeImage)
        setCorrectAsociation(choosedAsociation)
    }

    const giveIndication = async () => {
        Speech.stop()
        await speak(
            'Muy bien, has llegado a la ultima ronda, ahora Selecciona todas las imagenes que esten conectadas con la mostrada al centro'
        )
    }

    const build = () => {
        getImagesArrayAndSort()
        chooseCorrectAsociation()
        giveIndication()
    }

    useEffect(() => {
        console.log('Ejecutando build..ASOCIATIVE')
        build()
        return () => {
            setLeftImages([])
            setRightImages([])
            setSelectedImages([])
            setCorrectAsociation({})
            setCorrectAsociationImage(null)
        }
    }, [config])

    useEffect(() => {
        console.log('selectedImages:', selectedImages)
    }, [selectedImages])

    const handlePickImage = (id, index) => {
        console.log('Seleccionado:', id, 'Esperado:', correctAsociation.id)
        Speech.stop()
        if (Array.isArray(selectedImages) && selectedImages.includes(index)) return
        if (correctAsociation.id !== id) {
            onIncorrect()
            return
        }
        setSelectedImages(prev => {
            if (prev.length + 1 == correctAsociation.images.length) {
                onWin(true, id)
                return []
            }
            onSelect()
            return [...prev, index]
        })
    }

    return (
        <View style={styles.questionContainer}>
            <View
                style={{
                    width: '80%',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <Text style={styles.question}>
                    Selecciona todas las imagenes que esten conectadas con la
                    mostrada al centro
                </Text>
                <Image source={correctAsociationImage} style={styles.imageOption} />
            </View>
            <View
                style={{
                    flexDirection: 'row',
                    width: '100%',
                    justifyContent: 'space-between',
                }}
            >
                <View style={styles.smallImageContainer}>
                    {leftImages.map((current, index) => (
                        <TouchableOpacity
                            onPress={() =>
                                handlePickImage(current.id, `left-${index}`)
                            }
                            key={`left-${index}`}
                        >
                            <Image
                                source={current.image}
                                style={[
                                    styles.smallImageOption,
                                    Array.isArray(selectedImages) &&
                                        selectedImages.includes(`left-${index}`) &&
                                        styles.disabledImage,
                                ]}
                            />
                        </TouchableOpacity>
                    ))}
                </View>
                <View style={styles.smallImageContainer}>
                    {rigthImages.map((current, index) => (
                        <TouchableOpacity
                            onPress={() =>
                                handlePickImage(current.id, `right-${index}`)
                            }
                            key={`right-${index}`}
                        >
                            <Image
                                source={current.image}
                                style={[
                                    styles.smallImageOption,
                                    Array.isArray(selectedImages) &&
                                        selectedImages.includes(`right-${index}`) &&
                                        styles.disabledImage,
                                ]}
                            />
                        </TouchableOpacity>
                    ))}
                </View>
            </View>
        </View>
    )
}
//region ACTN
const Act1G = ({ navigation }) => {
    const [index, setIndex] = useState(0)
    const [pushKey, setPushKey] = useState(0)
    const [errorCount, setErrorCount] = useState(0)
    const handleShakeRef = useRef(null)
    const [insigniesScore, setInsigniesScore] = useState([0, 0, 0])
    const [score, setScore] = useState(0)
    const [corrects, setCorrects] = useState(0)
    const [incorrects, setIncorrects] = useState(0)

    const handlePushKey = () => {
        setPushKey(pushKey + 1)
    }

    const giveIncorrectMessage = async () => {
        const incorrectAssociations = [
            'Eso no es lo que buscas, intenta de nuevo.',
            '¡Ups! Parece que elegiste la opción equivocada.',
            'Esa no es la respuesta correcta, ¡inténtalo de nuevo!',
            '¡Casi! Pero esa no es la asociación correcta.',
            'Esa opción no corresponde, intenta otra vez.',
            'Parece que esa no es la correcta, ¡sigue intentando!',
            '¡Eso no es! Prueba con otra opción.',
            '¡Casi lo logras! Pero esa no es la correcta.',
        ]
        const randomChoosedMessage =
            incorrectAssociations[getRandom(incorrectAssociations.length)]
        await speak(randomChoosedMessage)
    }

    const giveCorrectMessage = async () => {
        const congratulationMessages = [
            '¡Muy bien! Has acertado.',
            '¡Excelente! Lo hiciste genial.',
            '¡Eso es correcto! Sigue así.',
            '¡Perfecto! Eres increíble.',
            '¡Buen trabajo! Lo has logrado.',
            '¡Felicidades! Elegiste la respuesta correcta.',
            '¡Increíble! Sabes mucho sobre esto.',
            '¡Bravo! Acertaste de nuevo.',
            '¡Fantástico! Sigue demostrando tus habilidades.',
            '¡Genial! Lo estás haciendo excelente.',
        ]
        const randomChoosedMessage =
            congratulationMessages[getRandom(congratulationMessages.length)]
        await speak(randomChoosedMessage)
    }

    const giveScore = () => {
        if (errorCount >= 10) {
            console.log('Se alcanzó el límite de errores. No se suman estampillas.')
            setCorrects(0)
            setIncorrects(0)
            return // Salimos de la función sin sumar estampillas
        }
        if (corrects == 0) {
            setInsigniesScore(prev => {
                const newScore = [...prev]
                newScore[0] += 1
                return newScore
            })
        }
        if (corrects == 1) {
            setInsigniesScore(prev => {
                const newScore = [...prev]
                newScore[1] += 1
                return newScore
            })
        }
        if (incorrects == 0) {
            setInsigniesScore(prev => {
                const newScore = [...prev]
                newScore[2] += 1
                return newScore
            })
        }
        setCorrects(0)
        setIncorrects(0)
    }

    const incorrect = () => {
        console.log('Respuesta incorrecta registrada. Reiniciando actividad...')
        setIncorrects(incorrects + 1)
        console.log('Incorrecto seleccionado, errores:', incorrects + 1)
        giveIncorrectMessage()
        setErrorCount(prev => {
            const newCount = prev + 1
            if (newCount >= 10) {
                console.log(
                    'Se alcanzó el límite de errores. Reiniciando contador...'
                )
                setIndex(0)
                setPushKey(pushKey + 1)
                giveScore()
                setTimeout(() => {
                    if (handleShakeRef.current) {
                        handleShake(handleShakeRef.current)
                    }
                }, 100)
                return 0
            }
            return newCount
        })
    }

    const correct = () => {
        if (index == levels.length - 1) {
            console.log('Actividad completada. Calculando insignias...')
            giveScore()
            return
        }
        console.log('Respuesta correcta, avanzando al siguiente nivel...', index + 1)
        setCorrects(corrects + 1)
        setScore(score + 10)
        giveCorrectMessage()

        setTimeout(() => setIndex(prev => prev + 1), 100)
        //setIndex(index + 1)
        handlePushKey()
    }

    const handleResponse = (isAscerted, id) => {
        console.log('Resultado de selección:', isAscerted, 'ID: ', id)
        if (!isAscerted) {
            incorrect()
            return
        }
        correct()
    }
    /* useEffect(() => {
        console.log('Estado inicial ACT1G:', { index })
    }, [])
 */
    useEffect(() => {
        navigation.setOptions({
            headerShown: false,
        })
        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE)

        return () => {
            ScreenOrientation.unlockAsync() // Desbloquear orientación
            setIndex(0) // Resetear al primer nivel
            setPushKey(0)
            setErrorCount(0)
            setInsigniesScore([0, 0, 0]) // Reiniciar insignias
            setScore(0)
            setCorrects(0)
            setIncorrects(0)
        }
    }, [])

    const [fontsLoaded] = useFonts({
        Akaju: require('../../../../assets/fonts/Akaju.otf'),
        Ocean: require('../../../../assets/fonts/SuperOcean.ttf'),
    })

    if (!fontsLoaded) {
        return null
    }

    const animaciones = {
        animation: 'rotate',
        duration: 3000,
        easing: 'linear',
        iterationCount: 'infinite',
    }

    const config = [
        {
            levelTitle: 'Medio de transporte correcto',
            objects: [
                {
                    id: 1,
                    image: require('../../../../assets/Actimg/bus.png'),
                    question:
                        'Seleccione el medio de transporte que se usa comúnmente para viajar en una ciudad',
                },
                {
                    id: 2,
                    image: require('../../../../assets/Actimg/ambulance.png'),
                    question:
                        'Seleccione el medio de transporte con el que iría al hospital',
                },
                {
                    id: 3,
                    image: require('../../../../assets/Actimg/boat.png'),
                    question:
                        'Seleccione el medio de transporte que se utiliza para navegar en el agua',
                },
            ],
        },
        {
            levelTitle: 'Seleccione a la persona con la profesion que se describe',
            objects: [
                {
                    id: 1,
                    image: require('../../../../assets/Actimg/doctor.png'),
                    question:
                        'Ayuda a las personas cuando están enfermas, duerme poco y es muy amable',
                },
                {
                    id: 2,
                    image: require('../../../../assets/Actimg/teacher.png'),
                    question:
                        'Ayuda a las personas a aprender, tiene paciencia y es muy sabio',
                },
                {
                    id: 3,
                    image: require('../../../../assets/Actimg/boat-captain.png'),
                    question:
                        'Dirige un barco, tiene mucha experiencia y es responsable',
                },
            ],
        },
    ]

    const asociationsConfig = {
        asociations: [
            {
                id: 1,
                images: [
                    require('../../../../assets/Actimg/ambulance.png'),
                    require('../../../../assets/Actimg/doctor.png'),
                ],
                placeImage: require('../../../../assets/Actimg/hospital.png'),
            },
            {
                id: 2,
                images: [
                    require('../../../../assets/Actimg/bus.png'),
                    require('../../../../assets/Actimg/teacher.png'),
                ],
                placeImage: require('../../../../assets/Actimg/school.png'),
            },
            {
                id: 3,
                images: [
                    require('../../../../assets/Actimg/boat.png'),
                    require('../../../../assets/Actimg/boat-captain.png'),
                ],
                placeImage: require('../../../../assets/Actimg/boat-place.png'),
            },
        ],
    }

    const handleShake = (ref, duration = 800) => {
        if (ref && typeof ref.shake === 'function') {
            try {
                ref.shake(duration)
            } catch (error) {
                console.error('Error al ejecutar la animación de shake:', error)
            }
        } else {
            console.warn(
                "Referencia inválida o el método 'shake' no está disponible."
            )
        }
    }

    const levels = [
        <BuildAsociativeDescriptionGame
            key={`level-1`}
            config={config[0]}
            onSelect={handleResponse}
            enableWelcome={pushKey == 0}
        />,
        <BuildAsociativeDescriptionGame
            key={`level-2`}
            config={config[1]}
            onSelect={handleResponse}
        />,
        <BuildAsociativeImagesGame
            key={`level-3`}
            config={asociationsConfig}
            onSelect={giveCorrectMessage}
            onWin={handleResponse}
            onIncorrect={incorrect}
        />,
        <CelebrationPage key={`level-4`} navigation={navigation} />,
    ]

    const estampillasImages = {
        amarillo: require('../../../../assets/estampillas/estampillaAmarilla.png'),
        azul: require('../../../../assets/estampillas/estampillaAzul.png'),
        morado: require('../../../../assets/estampillas/estampillaMorada.png'),
    }

    //region PANTALLA
    return (
        <ImageBackground
            source={require('../../../../assets/Actfondos/wallpaper1.png')}
            style={styles.container}
        >
            <View style={styles.header}>
                <Text style={styles.instructions1}>
                    Actividad 1: Eligiendo Sabiamente
                </Text>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Image
                        source={require('../../../../assets/Actimg/error-icon.png')}
                        style={styles.errorIcon}
                    />
                    <Text style={styles.errorText}>{errorCount}/10</Text>
                </View>
            </View>
            <View style={styles.innerContainer}>
                <Animatable.View
                    ref={handleShakeRef}
                    key={pushKey}
                    animation='fadeIn'
                    duration={500}
                    style={styles.contenedorActividad}
                >
                    {levels[index]}
                </Animatable.View>
                <BlurView intensity={200} style={styles.blurPuntaje}>
                    <Text style={styles.txtpuntaje}>PUNTAJE</Text>
                    <View style={styles.viewScore}>
                        <Text style={{ fontSize: 40 }}>{score}</Text>
                    </View>
                    {['amarillo', 'azul', 'morado'].map((color, i) => (
                        <View key={color} style={{ flexDirection: 'row' }}>
                            <View>
                                <Animatable.Image
                                    {...animaciones}
                                    style={styles.estampillas}
                                    source={estampillasImages[color]}
                                />
                            </View>
                            <View
                                style={{
                                    alignSelf: 'flex-end',
                                    flexDirection: 'row',
                                }}
                            >
                                <Text style={styles.txtPuntajeInterno}> x </Text>
                                <Text style={styles.txtPuntajeInterno}>
                                    {insigniesScore[i]}
                                </Text>
                            </View>
                        </View>
                    ))}
                </BlurView>
            </View>
            {/* <View style={{ alignSelf: 'flex-end' }}>
                <TouchableOpacity
                    style={styles.cajaBoton}
                    onPress={() => {
                        navigation.navigate('Actividad2G')
                    }}
                >
                    <Text style={styles.TextoBoton}>--►</Text>
                </TouchableOpacity>
            </View> */}
        </ImageBackground>
    )
}

//region STYLES
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFF',
    },
    instructions1: {
        fontSize: 30,
        fontFamily: 'Akaju',
        color: '#da70d6',
        textAlign: 'left',
    },
    innerContainer: {
        //backgroundColor: 'gray',
        flex: 0.96,
        justifyContent: 'space-between',
        flexDirection: 'row',
        width: '90%',
    },
    contenedorActividad: {
        flexDirection: 'row',
        flex: 0.78,
        backgroundColor: 'rgba(255, 255, 255, 0.85)',
        borderRadius: 30,
        alignContent: 'space-between',
        /* borderStyle: 'dashed',
        borderWidth: 2,
        borderColor: '#5f9ea0', */
    },
    blurPuntaje: {
        flex: 0.2,
        overflow: 'hidden',
        borderRadius: 30,
        alignItems: 'center',
        /* borderStyle: 'dashed',
        borderWidth: 2,
        borderColor: '#5f9ea0', */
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
    },
    txtpuntaje: {
        fontSize: 24,
        fontFamily: 'Ocean',
        color: '#06AED5',
        margin: 20,
    },
    cajaBoton: {
        backgroundColor: '#00bfff',
        borderRadius: 30,
        paddingVertical: 1,
        width: 50,
    },
    TextoBoton: {
        textAlign: 'center',
        color: 'white',
        fontWeight: 'bold',
        fontSize: 20,
    },
    questionContainer: {
        width: '100%',
        justifyContent: 'space-evenly',
        alignItems: 'center',
    },
    imageOption: {
        width: 110,
        height: 110,
        margin: 10,
        borderWidth: 3,
        borderColor: 'transparent',
    },
    imageContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
        flexWrap: 'wrap',
        height: 'auto',
    },
    question: {
        fontFamily: 'Ocean',
        textAlign: 'center',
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
        alignItems: 'center',
        justifyContent: 'space-evenly',
        width: '90%',
        marginBottom: 5,
    },
    smallImageOption: {
        width: 65,
        height: 65,
        margin: 10,
        borderWidth: 3,
        borderColor: 'transparent',
    },
    smallImageContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '45%',
        flexWrap: 'wrap',
        height: 'auto',
    },
    disabledImage: {
        opacity: 0.5,
        borderWidth: 2,
        borderColor: 'gray',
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
})

export default Act1G
