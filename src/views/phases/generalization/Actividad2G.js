import React, { useRef, useState, useEffect } from 'react'
import {
    View,
    StyleSheet,
    PanResponder,
    Animated,
    Image,
    Text,
    ImageBackground,
    TouchableOpacity,
} from 'react-native'
import * as ScreenOrientation from 'expo-screen-orientation'
import { BlurView } from 'expo-blur'
import * as Animatable from 'react-native-animatable'
import * as Speech from 'expo-speech'
import LottieView from 'lottie-react-native'
import { Audio } from 'expo-av'
import { Path, Svg } from 'react-native-svg'
import { RP } from '../../../utils/constants/routes.constants'

const getRandom = range => {
    return Math.floor(Math.random() * range)
}

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms))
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

const playSound = async soundFile => {
    const { sound } = await Audio.Sound.createAsync(soundFile)
    await sound.playAsync()
}

const CelebrationPage = ({ navigation }) => {
    return (
        <TouchableOpacity
            style={StyleSheet.absoluteFill}
            onPress={() => navigation.navigate(RP.actividad4G)}
        >
            <View style={styles.celebrationContainer}>
                <LottieView
                    source={require('../../../../src/components/Celebration.json')}
                    autoPlay
                    loop
                    style={styles.celebrationAnimation}
                />

                <Text style={styles.congratsText}>¡Felicidades!</Text>
                <Text style={styles.subText}>¡Lo lograste!</Text>
            </View>
        </TouchableOpacity>
    )
}

const BuildGeneralizationSoundGame = ({
    config,
    onSelect,
    Max = 4,
    EnableWelcome = false,
}) => {
    const [animalImages, setAnimalImages] = useState([])
    const [correctAnimal, setCorrectAnimal] = useState({})
    const [isDisabled, setIsDisabled] = useState(true)

    const giveWelcomeMessage = async () => {
        await speak(
            '¡Bienvenido al Juego de Sonidos Animales! Escucha el sonido y selecciona el animal correcto.'
        )
        handlePlaySound()
    }

    const randomImageSelection = () => {
        const shuffledImages = [...config.animals].sort(() => Math.random() - 0.5)
        const selection = shuffledImages.slice(
            0,
            Math.min(Max, shuffledImages.length)
        )
        setAnimalImages(selection)
        return selection
    }

    const handlePlaySound = async sound => {
        Speech.stop()
        if (isDisabled) return
        await playSound(sound)
    }

    const selectAnimalToBeCorrect = animals => {
        const randomIndex = getRandom(animals.length)
        const choosedAnimal = animals[randomIndex]
        setCorrectAnimal(choosedAnimal)
        return choosedAnimal
    }

    const onPickImage = object => {
        if (isDisabled) return
        if (object.id !== correctAnimal.id) {
            onSelect(false, object.id)
            return
        }
        onSelect(true, object.id)
    }

    const build = () => {
        const selection = randomImageSelection()
        const correctAnimal = selectAnimalToBeCorrect(selection)
        if (EnableWelcome) giveWelcomeMessage()
        setIsDisabled(false)
    }

    useEffect(() => {
        build()
        return () => {
            ScreenOrientation.unlockAsync()
        }
    }, [])

    return (
        <View style={styles.gameContainer}>
            <View
                style={{
                    flexDirection: 'row',
                    width: '100%',
                    justifyContent: 'space-evenly',
                }}
            >
                <TouchableOpacity
                    id='bocina-contenedor'
                    onPress={() => handlePlaySound(correctAnimal.sound)}
                >
                    <Image
                        source={require('../../../assets/bocina.png')}
                        id='bocina'
                        style={styles.soundImage}
                    />
                </TouchableOpacity>
                <View id='animals-container' style={styles.animalsContainer}>
                    {animalImages.map(current => (
                        <TouchableOpacity
                            key={current.id}
                            onPress={() => onPickImage(current)}
                        >
                            <Image source={current.image} style={styles.animal} />
                        </TouchableOpacity>
                    ))}
                </View>
            </View>
        </View>
    )
}

const BuildGeneralizationLineGame = ({
    config,
    OnSelect,
    Max = 3,
    EnableWelcome = false,
    CorrectAnimalId,
}) => {
    const [animal, setAnimal] = useState({})
    const [showingFoods, setShowingFoods] = useState([])
    const [paths, setPaths] = useState([])
    const currentPathRef = useRef([])
    const [isDrawing, setIsDrawing] = useState(false)
    const [imageLayout, setImageLayout] = useState(null)
    const [foodLayouts, setFoodLayouts] = useState([])

    const giveWelcomeMessage = async () => {
        await speak(
            ' ¡Bienvenido al Juego de Conexión Animal! Asocia correctamente cada alimento con su animal trazando líneas.'
        )
    }

    const checkCollisions = (x, y) => {
        for (let i = 0; i < foodLayouts.length; i++) {
            const { x: foodX, y: foodY, width, height, id } = foodLayouts[i]

            if (
                x >= foodX &&
                x <= foodX + width &&
                y >= foodY &&
                y <= foodY + height
            ) {
                return id
            }
        }
        return null
    }

    const onTouchStart = event => {
        const locationX = event.nativeEvent.locationX
        const locationY = event.nativeEvent.locationY
        const isValidStart = checkIsHoveringAnimalReference(locationX, locationY)
        if (!isValidStart) return
        setIsDrawing(true)
        currentPathRef.current = []
    }

    const checkIsHoveringAnimalReference = (locationX, locationY) => {
        return (
            locationX >= imageLayout.x &&
            locationX <= imageLayout.x + imageLayout.width &&
            locationY >= imageLayout.y &&
            locationY <= imageLayout.y + imageLayout.height
        )
    }

    const onTouchMove = event => {
        if (!isDrawing) return

        const locationX = event.nativeEvent.locationX
        const locationY = event.nativeEvent.locationY

        const newPoint = `${
            currentPathRef.current.length === 0 ? 'M' : ''
        }${locationX.toFixed(0)},${locationY.toFixed(0)} `
        currentPathRef.current.push(newPoint)

        setPaths(prev => [...prev])
    }

    const onTouchEnd = event => {
        if (!isDrawing) return

        const locationX = event.nativeEvent.locationX
        const locationY = event.nativeEvent.locationY

        setIsDrawing(false)
        setPaths(prevPaths => [...prevPaths, currentPathRef.current.join('')])
        const checkOnHover = checkCollisions(locationX, locationY)
        handleTouchFood(checkOnHover)
        setPaths([])
    }

    const handleTouchFood = id => {
        if (!isDrawing || !id) return
        const isCorrect = id === animal.id
        setPaths([])
        OnSelect(isCorrect, id)
    }

    const AnimalSelection = animals => {
        const randomIndex = getRandom(animals.length)
        const choosedAnimal = animals[randomIndex]
        setAnimal(choosedAnimal)
    }

    const chooseShowingFoods = () => {
        const availableAnimals = [...config.animals]
        let correctAnimal = {}

        if (CorrectAnimalId) {
            correctAnimal = availableAnimals.find(a => a.id === CorrectAnimalId)
        }

        const selection = availableAnimals
            .filter(a => a.id !== correctAnimal?.id)
            .slice(0, Math.min(Max - 1, availableAnimals.length))

        if (correctAnimal) {
            selection.push(correctAnimal)
            setAnimal(correctAnimal)
        }

        const randomizedSelection = selection.sort(() => Math.random() - 0.5)

        setShowingFoods(randomizedSelection)

        return randomizedSelection
    }

    const build = () => {
        const animals = chooseShowingFoods()
        if (!CorrectAnimalId) AnimalSelection()
        if (EnableWelcome == true) giveWelcomeMessage()
    }

    useEffect(() => {
        build()
        return () => {
            ScreenOrientation.unlockAsync()
        }
    }, [])

    const onFoodImageLayout = (event, id) => {
        const { x, y, width, height } = event.nativeEvent.layout
        setFoodLayouts(prevLayouts => [
            ...prevLayouts,
            { id, x, y, width: 70, height: 70 },
        ])
    }

    const onImageLayout = event => {
        const { x, y, width, height } = event.nativeEvent.layout
        setImageLayout({ x, y, width, height })
    }

    return (
        <Svg
            style={styles.gameContainerDraw}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
        >
            <View pointerEvents='none'>
                <View
                    pointerEvents='none'
                    style={{ gap: 3, flexWrap: 'wrap', maxHeight: '80%' }}
                >
                    {showingFoods.map(current => (
                        <View
                            pointerEvents='none'
                            key={current.id}
                            onLayout={event => onFoodImageLayout(event, current.id)}
                        >
                            <Image
                                source={current.foodImage}
                                style={styles.animal}
                            />
                        </View>
                    ))}
                </View>
                <View
                    style={{ left: '70%', bottom: '50%' }}
                    onLayout={event => onImageLayout(event)}
                >
                    <Image
                        source={animal.image}
                        style={{ width: 110, height: 110 }}
                    />
                </View>
            </View>
            {paths.map((path, index) => (
                <Path
                    key={`path-${index}`}
                    d={path}
                    fill='transparent'
                    strokeWidth={3}
                    strokeLinejoin='round'
                    strokeLinecap='round'
                    stroke='cyan'
                />
            ))}
            <Path
                d={currentPathRef.current.join('')}
                fill='transparent'
                strokeWidth={3}
                strokeLinejoin='round'
                strokeLinecap='round'
                stroke='cyan'
            />
        </Svg>
    )
}

const Act2G = ({ navigation }) => {
    const [index, setIndex] = useState(0)
    const [shakeKey, setShakeKey] = useState(0)
    const handleShakeRef = useRef(null)
    const [insigniesScore, setInsigniesScore] = useState([0, 0, 0])
    const [score, setScore] = useState(0)
    const [corrects, setCorrects] = useState(0)
    const [incorrects, setIncorrects] = useState(0)
    const [errorCount, setErrorCount] = useState(0)
    const [actualAnimalToFeedId, setActualAnimalToFeedId] = useState(0)
    const [isUpdating, setIsUpdating] = useState(false)

    const handlePushKey = () => {
        setShakeKey(shakeKey + 1)
    }

    useEffect(() => {
        navigation.setOptions({
            headerShown: false,
        })
        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE)

        return () => {
            ScreenOrientation.unlockAsync()
        }
    }, [])

    const animaciones = {
        animation: 'rotate',
        duration: 3000,
        easing: 'linear',
        iterationCount: 'infinite',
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
        if (errorCount < 9) {
            setInsigniesScore(prev => {
                const newScore = [...prev]
                newScore[0] += 1
                return newScore
            })
        }
        if (errorCount < 6) {
            setInsigniesScore(prev => {
                const newScore = [...prev]
                newScore[1] += 1
                return newScore
            })
        }
        if (errorCount < 3) {
            setInsigniesScore(prev => {
                const newScore = [...prev]
                newScore[2] += 1
                return newScore
            })
        }
        setCorrects(0)
        setIncorrects(0)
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

    const incorrect = () => {
        setIncorrects(incorrects + 1)
        giveIncorrectMessage()
        setErrorCount(prev => {
            const newCount = prev + 1
            if (newCount >= 10) {
                setIndex(index - 1)
                handlePushKey()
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
        setCorrects(corrects + 1)
        setScore(score + 10)
        giveCorrectMessage()
        setIndex(index + 1)
        handlePushKey()
        if (!index < levels.length) giveScore()
    }

    const handleResponse = async (isAscerted, id) => {
        Speech.stop()
        if (!isAscerted) {
            incorrect()
            return
        }
        setIsUpdating(true)
        setActualAnimalToFeedId(id)
        correct()
        setIsUpdating(false)
    }

    const config = {
        animals: [
            {
                id: 1,
                image: require('../../../assets/ActImg/cat2.png'),
                sound: require('../../../assets/sounds/cat.mp3'),
                foodImage: require('../../../assets/ActImg/cat-food.png'),
            },
            {
                id: 2,
                image: require('../../../assets/ActImg//cow.png'),
                sound: require('../../../assets/sounds/cow.mp3'),
                foodImage: require('../../../assets/ActImg/cow-food.png'),
            },
            {
                id: 3,
                image: require('../../../assets/ActImg/dog2.png'),
                sound: require('../../../assets/sounds/dog.mp3'),
                foodImage: require('../../../assets/ActImg/dog-food.png'),
            },
            {
                id: 4,
                image: require('../../../assets/ActImg/duck.png'),
                sound: require('../../../assets/sounds/pato.mp3'),
                foodImage: require('../../../assets/ActImg/duck-food.png'),
            },
            {
                id: 5,
                image: require('../../../assets/ActImg/goat.png'),
                sound: require('../../../assets/sounds/oveja.mp3'),
                foodImage: require('../../../assets/ActImg/goat-food.png'),
            },
            {
                id: 6,
                image: require('../../../assets/ActImg/hen.png'),
                sound: require('../../../assets/sounds/hen.mp3'),
                foodImage: require('../../../assets/ActImg/hen-food.png'),
            },
            {
                id: 7,
                image: require('../../../assets/ActImg/pig.png'),
                sound: require('../../../assets/sounds/cerdo.mp3'),
                foodImage: require('../../../assets/ActImg/pig-food.png'),
            },
            {
                id: 8,
                image: require('../../../assets/ActImg/turkey.png'),
                sound: require('../../../assets/sounds/pavo.mp3'),
                foodImage: require('../../../assets/ActImg/turkey-food.png'),
            },
        ],
    }

    const levels = [
        <BuildGeneralizationSoundGame
            config={config}
            Max={2}
            onSelect={handleResponse}
            EnableWelcome
        />,
        <BuildGeneralizationLineGame
            config={config}
            OnSelect={handleResponse}
            Max={3}
            EnableWelcome
            CorrectAnimalId={actualAnimalToFeedId}
        />,
        <BuildGeneralizationSoundGame
            config={config}
            Max={4}
            onSelect={handleResponse}
        />,
        <BuildGeneralizationLineGame
            config={config}
            OnSelect={handleResponse}
            CorrectAnimalId={actualAnimalToFeedId}
            Max={4}
        />,
        <BuildGeneralizationSoundGame
            config={config}
            Max={6}
            onSelect={handleResponse}
        />,
        <BuildGeneralizationLineGame
            config={config}
            OnSelect={handleResponse}
            Max={6}
            CorrectAnimalId={actualAnimalToFeedId}
        />,
        <CelebrationPage navigation={navigation} />,
    ]

    const estampillasImages = {
        amarillo: require('../../../assets/estampillas/estampillaAmarilla.png'),
        azul: require('../../../assets/estampillas/estampillaAzul.png'),
        morado: require('../../../assets/estampillas/estampillaMorada.png'),
    }

    //region PANTALLA
    return (
        <ImageBackground
            source={require('../../../assets/Actfondos/wallpaper1.png')}
            style={styles.container}
        >
            <View style={styles.header}>
                <Text style={styles.instructions1}>
                    Actividad 2: Adivina, adivinador, ¿Que animal soy?
                </Text>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Image
                        source={require('../../../assets/ActImg/error-icon.png')}
                        style={styles.errorIcon}
                    />
                    <Text style={styles.errorText}>{errorCount}/10</Text>
                </View>
            </View>
            <View style={styles.innerContainer}>
                <Animatable.View
                    ref={handleShakeRef}
                    key={shakeKey}
                    animation='fadeIn'
                    duration={500}
                    style={styles.contenedorActividad}
                >
                    {!isUpdating && levels[index]}
                </Animatable.View>
                <BlurView intensity={200} style={styles.blurPuntaje}>
                    <TouchableOpacity 
                    onPress={() => {
                        navigation.navigate(RP.generalization.four)
                        }}>
                            <View>
                                <Text style={[styles.txtpuntaje]}>PUNTAJE</Text>
                            </View>
                    </TouchableOpacity>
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
                        navigation.navigate('phases')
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
        fontSize: 25,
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
    soundImage: {
        height: 40,
        width: 40,
    },
    animal: {
        height: 80,
        width: 80,
    },
    gameContainer: {
        width: '100%',
        height: '100%',
        justifyContent: 'space-evenly',
    },
    gameContainerDraw: {
        width: '100%',
        height: '100%',
        position: 'absolute',
    },
    animalsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        maxWidth: '50%',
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
    gameArea: {
        flex: 1,
        width: '100%',
        justifyContent: 'space-evenly',
        height: '100%',
    },
})

export default Act2G
