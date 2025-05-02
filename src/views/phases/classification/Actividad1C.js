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

const CelebrationPage = () => {
    return (        
        <View style={styles.celebrationContainer}>
            <LottieView
                source={require('../../../components/Celebration.json')}
                autoPlay
                loop
                style={styles.celebrationAnimation}
            />
            <Text style={styles.congratsText}>¡Felicidades!</Text>
            <Text style={styles.subText}>¡Lo lograste!</Text>
        </View>
    )
}

//region BuildBagCatch
const BuildBagCatchingGame = ({
    config,
    OnSelect,
    CorrectCategory,
    Max = 13,
    MaxCorrects = 5,
    MaxElementsOnScreen = 4,
    FallingSpeed = 10,
    onWin,
}) => {
    const [category, setCategory] = useState('')
    const [showingImages, setShowingImages] = useState([])
    const [elementsInScreen, setElementsInScreen] = useState([])
    const [bagRef, setBagRef] = useState({ width: 100, height: 100 })
    const [bagPosition, setBagPosition] = useState({ x: 0, y: 200 })
    const [gameArea, setGameArea] = useState({})
    const [correctCatched, setCorrectCatched] = useState(0)
    const bagPositionRef = useRef(bagPosition)
    const correctCategorieRef = useRef(category)
    const gameAreaRef = useRef(gameArea)
    const [isDisabled, setIsDisabled] = useState(true)
    const [isGameBucleRunning, setIsGameBucleRunning] = useState(false)

    useEffect(() => {
        gameAreaRef.current = gameArea
    }, [gameArea])
    useEffect(() => {
        bagPositionRef.current = bagPosition
    }, [bagPosition])
    useEffect(() => {
        correctCategorieRef.current = category
    }, [category])

    const chooseImagesToUse = () => {
        let choosedCategory
        if (CorrectCategory) {
            choosedCategory = config.objects
                .filter(o => o.categorie === CorrectCategory)
                .slice(0, MaxCorrects)
                .sort(() => Math.random() - 0.5)
            setCategory(CorrectCategory)
        }

        const choosedImages = config.objects
            .sort(() => Math.random() - 0.5)
            .filter(o => o.categorie !== CorrectCategory)
            .slice(0, Max - Math.min(MaxCorrects, Max))

        if (CorrectCategory) {
            choosedImages.push(...choosedCategory)
        }
        choosedImages.sort(() => Math.random() - 0.5)
        setShowingImages(choosedImages)
    }

    const checkCollisions = () => {
        const updates = [] // Almacena las actualizaciones para procesarlas después

        setElementsInScreen(prevPositions => {
            const remainingPositions = prevPositions.filter(pos => {
                const bagLeft = bagPositionRef.current.x
                const bagRight = bagPositionRef.current.x + bagRef.width
                const bagTop = bagPositionRef.current.y
                const bagBottom = bagPositionRef.current.y + bagRef.height / 5

                const objectLeft = pos.x
                const objectRight = pos.x + 50
                const objectTop = pos.y
                const objectBottom = pos.y + 50

                const isColliding =
                    objectRight <= bagRight &&
                    objectLeft >= bagLeft &&
                    objectBottom > bagTop &&
                    objectTop < bagBottom

                if (isColliding) {
                    const referedObject = config.objects.find(
                        p => p.id == pos.sourceId
                    )
                    const isCorrect =
                        referedObject.categorie == correctCategorieRef.current

                    if (isCorrect) {
                        setCorrectCatched(prev => prev + 1) // Incrementa aciertos
                    }

                    // En lugar de llamar directamente a OnSelect, lo almacenamos
                    updates.push(() => OnSelect(isCorrect, pos.sourceId))
                }

                return !isColliding
            })

            return remainingPositions
        })
        // Ejecutamos las actualizaciones después del render actual
        updates.forEach(update => update())
    }

    const randomCategorieSelection = () => {
        const randomIndex = Math.floor(Math.random() * config.categories.length)
        const randomCategory = config.categories[randomIndex]
        setCategory(randomCategory)
    }

    const panResponder = PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderMove: (e, gestureState) => {
            if (isDisabled) return
            const sincronizedGestureState = gestureState.moveX - bagRef.width
            if (sincronizedGestureState <= gameArea.x) return
            setBagPosition({
                x: Math.min(sincronizedGestureState, gameArea.width - 100),
                y: bagPosition.y,
            })
        },
    })

    const updateFallingObjects = () => {
        setElementsInScreen(prev =>
            prev.map(c => ({
                ...c,
                y: c.y + FallingSpeed / 5,
            }))
        )

        checkCollisions()
    }

    const onBagLayout = event => {
        const { x, y, width, height } = event.nativeEvent.layout
        setBagRef({ x, y, width, height })
    }

    useEffect(() => {
        const initialize = async () => {
            if (!gameArea.width || !gameArea.height) return

            await chooseImagesToUse()
            if (!CorrectCategory) await randomCategorieSelection()
            setIsDisabled(false)
        }

        initialize()
    }, [gameArea])

    useEffect(() => {
        if (correctCatched == MaxCorrects) {
            setIsDisabled(true)
            setIsGameBucleRunning(false) //detener objetos
            onWin()
        }
    }, [correctCatched, MaxCorrects, onWin])

    useEffect(() => {
        const timer = setTimeout(async () => {
            if (isGameBucleRunning) return

            await setObjectsSequence()
        }, 10)

        return () => clearTimeout(timer)
    }, [showingImages])
    //region atascoEffect
    /*  useEffect(() => {
        setElementsInScreen([])
        setShowingImages([])
        setIsGameBucleRunning(false)
        const interval = setInterval(() => {
            updateFallingObjects()
        }, 30)

        return () => clearInterval(interval)
    }, []) */
    useEffect(() => {
        let animationFrameId

        const animate = () => {
            updateFallingObjects()
            animationFrameId = requestAnimationFrame(animate)
        }

        animationFrameId = requestAnimationFrame(animate)

        return () => cancelAnimationFrame(animationFrameId)
    }, [])

    const setObjectsSequence = async () => {
        const getRandomObject = () => {
            const randomIndex = Math.floor(Math.random() * showingImages.length)
            return showingImages[randomIndex]
        }
        while (
            elementsInScreen.length < MaxElementsOnScreen &&
            showingImages.length > 0
        ) {
            setIsGameBucleRunning(true)
            const currentObject = getRandomObject()
            const newElement = {
                image: currentObject.image,
                category: currentObject.categorie,
                sourceId: currentObject.id,
                id: `${currentObject.id}-${Math.random()}`,
                x: Math.max(getRandom(gameArea.width - 100), 100),
                y: 0,
            }
            setElementsInScreen(prev => [...prev, newElement])

            const randomWaitTime = Math.max(getRandom(2000), 1900)
            await wait(randomWaitTime)
        }
        setIsGameBucleRunning(false)
    }

    const onGameAreaLayout = event => {
        const { x, y, width, height } = event.nativeEvent.layout
        setGameArea({ x, y, width, height })
    }
    //region Elementos
    return (
        <View
            style={styles.gameContainerDraw}
            onLayout={event => onGameAreaLayout(event)}
        >
            <View>
                <Text style={styles.subText}>{category}</Text>
            </View>
            {elementsInScreen.map((object, index) => (
                <View
                    key={object.id}
                    style={[styles.animal, { top: object.y, left: object.x }]}
                >
                    <Image source={object.image} style={styles.animal} />
                </View>
            ))}
            <View
                {...panResponder.panHandlers}
                onLayout={event => onBagLayout(event)}
                style={[
                    { position: 'absolute', width: 100 },
                    {
                        transform: [
                            { translateX: bagPosition.x },
                            { translateY: bagPosition.y },
                        ],
                    },
                ]}
                id='bag'
            >
                <Image
                    source={require('../../../assets/ActImg/bag.png')}
                    style={{ width: 100, height: 100 }}
                />
            </View>
        </View>
    )
}

const Act1C = ({ navigation }) => {
    const [index, setIndex] = useState(0)
    const [shakeKey, setShakeKey] = useState(0)
    const handleShakeRef = useRef(null)
    const [insigniesScore, setInsigniesScore] = useState([0, 0, 0])
    const [score, setScore] = useState(0)
    const [corrects, setCorrects] = useState(0)
    const [incorrects, setIncorrects] = useState(0)
    const [errorCount, setErrorCount] = useState(0)
    const [totalError, setTotalErrors] = useState(0)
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
            '¡Oh no! Ese objeto no pertenece a esta categoría, prueba otra vez.',
            '¡Uy! Ese no es el objeto que estamos buscando.',
            'Parece que no encaja en la categoría, ¡intenta con otro!',
            '¡Casi! Pero ese no va en la bolsa correcta.',
            'Ese objeto no corresponde a esta categoría, ¡sigue intentándolo!',
            '¡No te preocupes! Puedes intentarlo de nuevo.',
            '¡Eso no es lo que buscábamos! Mira bien e inténtalo otra vez.',
            '¡Casi lo consigues! Pero ese no pertenece aquí.',
        ]
        const randomChoosedMessage =
            incorrectAssociations[getRandom(incorrectAssociations.length)]
        await speak(randomChoosedMessage)
    }

    const giveCorrectMessage = async () => {
        const congratulationMessages = [
            '¡Genial! Atrapaste el objeto correcto.',
            '¡Muy bien! Ese objeto pertenece a la categoría.',
            '¡Perfecto! Lo hiciste estupendamente.',
            '¡Eso es! Este objeto sí va en la bolsa correcta.',
            '¡Fantástico! Estás acertando de lleno.',
            '¡Impresionante! Atrapaste el objeto ideal.',
            '¡Felicidades! Clasificaste correctamente.',
            '¡Bravo! Este objeto pertenece a la categoría.',
            '¡Excelente trabajo! Sigue recogiendo objetos correctos.',
            '¡Buen ojo! Ese es justo el objeto que buscábamos.',
        ]
        const randomChoosedMessage =
            congratulationMessages[getRandom(congratulationMessages.length)]
        await speak(randomChoosedMessage)
    }

    const giveScore = () => {
        if (corrects <= 2) {
            setInsigniesScore(prev => {
                const newScore = [...prev]
                newScore[0] += 1
                setScore(prev => prev + 1)
                return newScore
            })
        }
        if (corrects >= 3 && corrects <= 4) {
            setInsigniesScore(prev => {
                const newScore = [...prev]
                newScore[1] += 1
                setScore(prev => prev + 1)
                return newScore
            })
        }
        if (corrects >= 6) {
            setInsigniesScore(prev => {
                const newScore = [...prev]
                newScore[2] += 1
                setScore(prev => prev + 1)
                return newScore
            })
        }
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
        setTotalErrors(totalError + 1)
        setIncorrects(incorrects + 1)
        giveIncorrectMessage()
        setErrorCount(prev => {
            const newCount = prev + 1
            if (newCount >= 3) {
                if (index > 0) setIndex(index - 1)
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

    const win = () => {
        setIsUpdating(true)
        setIndex(index + 1)
        handlePushKey()
        setErrorCount(0)
        if (!index < levels.length) giveScore()
        setIsUpdating(false)
    }

    const correct = () => {
        giveCorrectMessage()
        setCorrects(corrects + 1)
    }

    const handleResponse = async (isAscerted, id) => {
        Speech.stop()
        if (!isAscerted) {
            incorrect()
            return
        }
        correct()
    }

    //region Imagenes
    const config = {
        categories: ['Partes Cuerpo', 'Emociones', 'Transportee'],
        objects: [
            {
                id: 1,
                categorie: 'Partes Cuerpos',
                image: require('../../../assets/ActImg/hand.png'),
            },
            {
                id: 2,
                categorie: 'Partes Cuerpo',
                image: require('../../../assets/ActImg/ear.png'),
            },
            {
                id: 3,
                categorie: 'Partes Cuerpo',
                image: require('../../../assets/ActImg/eye.png'),
            },
            {
                id: 4,
                categorie: 'Partes Cuerpo',
                image: require('../../../assets/ActImg/nose.png'),
            },
            {
                id: 5,
                categorie: 'Partes Cuerpo',
                image: require('../../../assets/ActImg/lips.png'),
            },
            {
                id: 6,
                categorie: 'Emociones',
                image: require('../../../assets/ActImg/happy.png'),
            },
            {
                id: 7,
                categorie: 'Emociones',
                image: require('../../../assets/ActImg/angry.png'),
            },
            {
                id: 8,
                categorie: 'Emociones',
                image: require('../../../assets/ActImg/sad.png'),
            },
            {
                id: 9,
                categorie: 'Emociones',
                image: require('../../../assets/ActImg/surprised.png'),
            },
            {
                id: 10,
                categorie: 'Emociones',
                image: require('../../../assets/ActImg/love.png'),
            },
            {
                id: 11,
                categorie: 'Transporte',
                image: require('../../../assets/ActImg/bike.png'),
            },
            {
                id: 12,
                categorie: 'Transporte',
                image: require('../../../assets/ActImg/bycicle.png'),
            },
            {
                id: 13,
                categorie: 'Transporte',
                image: require('../../../assets/ActImg/car.png'),
            },
            {
                id: 14,
                categorie: 'Transporte',
                image: require('../../../assets/ActImg/boat.png'),
            },
            {
                id: 15,
                categorie: 'Transporte',
                image: require('../../../assets/ActImg/plane.png'),
            },
        ],
    }

    const estampillasImages = {
        amarillo: require('../../../assets/estampillas/estampillaAmarilla.png'),
        azul: require('../../../assets/estampillas/estampillaAzul.png'),
        morado: require('../../../assets/estampillas/estampillaMorada.png'),
    }

    const levels = [
        <BuildBagCatchingGame
            OnSelect={handleResponse}
            config={config}
            CorrectCategory='Partes Cuerpo'
            onWin={win}
            Max={10}
            MaxCorrects={5}
        />,
        <BuildBagCatchingGame
            OnSelect={handleResponse}
            config={config}
            CorrectCategory='Emociones'
            onWin={win}
            Max={10}
            MaxCorrects={5}
        />,
        <BuildBagCatchingGame
            OnSelect={handleResponse}
            config={config}
            CorrectCategory='Transporte'
            onWin={win}
            Max={10}
            MaxCorrects={5}
        />,
        <TouchableOpacity
        style={StyleSheet.absoluteFill}
        onPress={() => navigation.navigate(RP.actividad2C)}
        >
        <CelebrationPage  />,
        </TouchableOpacity>,
    ]

    //region PANTALLA
    return (
        <ImageBackground
            source={require('../../../assets/Actfondos/wallpaper1.png')}
            style={styles.container}
        >
            <View style={styles.header}>
                <Text style={styles.instructions1}>
                    Actividad 1: Rellena el costal
                </Text>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Image
                        source={require('../../../assets/ActImg/error-icon.png')}
                        style={styles.errorIcon}
                    />
                    <Text style={styles.errorText}>{errorCount}/3</Text>
                </View>
            </View>
            <View style={styles.innerContainer}>
                <Animatable.View
                    ref={handleShakeRef}
                    key={shakeKey}
                    animation='fadeIn'
                    duration={500}
                    style={styles.contenedorActividad}
                    pointerEvents={isUpdating ? 'none' : 'auto'}
                >
                    {levels[index]}
                </Animatable.View>
                <BlurView intensity={200} style={styles.blurPuntaje}>
                    <TouchableOpacity
                                                onPress={() => {
                                                    navigation.navigate(RP.actividad2C)
                                                }}
                                            >
                    <Text style={styles.txtpuntaje}>PUNTAJE</Text>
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
                        navigation.navigate('Actividad2C')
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
        position: 'absolute',
        width: 50,
        height: 50,
    },
    gameContainerDraw: {
        flex: 1,
        position: 'relative',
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

export default Act1C
