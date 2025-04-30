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
import { RP } from '../../../utils/constants/routes.constants'

const getRandom = range => {
    return Math.floor(Math.random() * range)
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

const CircularLayout = ({ children }) => {
    const radius = 100
    const center = { x: radius, y: radius }
    const totalItems = Math.min(children.length, 10)

    const [positions, setPositions] = useState([])

    useEffect(() => {
        if (positions.length === 0) {
            const newPositions = children.map((_, index) => {
                const angle = (2 * Math.PI * index) / totalItems
                return {
                    left: center.x + radius * Math.cos(angle) - 25,
                    top: center.y + radius * Math.sin(angle) - 25,
                }
            })
            setPositions(newPositions)
        }
    }, [children.length])

    return (
        <View
            style={[
                styles.container,
                { position: 'relative', width: 2 * radius, height: 2 * radius },
            ]}
        >
            {children.map((child, index) => {
                const position = positions[index] || {}
                return (
                    <Animated.View
                        key={index}
                        style={[
                            styles.item,
                            {
                                position: 'absolute',
                                left: position.left || 0,
                                top: position.top || 0,
                            },
                        ]}
                    >
                        {child}
                    </Animated.View>
                )
            })}
        </View>
    )
}

const Blender = ({ source, images, style, onLayout }) => {
    return (
        <View>
            <Image source={source} style={style} onLayout={onLayout} />

            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                {images.map((current, index) => (
                    <Image
                        key={index}
                        source={current.image}
                        style={styles.fruitOnBlender}
                    />
                ))}
            </View>
        </View>
    )
}

const BuildClasificationGame = ({ config, correctColorProp, onSelect, Max }) => {
    const [optionImages, setOptionImages] = useState([])
    const [correctColor, setCorrectColor] = useState('')
    const [correctColorCantity, setCorrectColorCantity] = useState(0)
    const [imageLayout, setImageLayout] = useState(null)
    const [referenceLayout, setReferenceLayout] = useState({
        x: 0,
        y: 0,
        width: 0,
        height: 0,
    })
    const [animatedValues, setAnimatedValues] = useState({})
    const dragOffset = useRef({ x: 0, y: 0 })
    const [isLoaded, setIsLoaded] = useState(false)
    const [shakeKey, setShakeKey] = useState(0)
    const [correctAnswers, setCorrectAnswers] = useState([])
    const [imagesOnBlender, setImagesOnBlender] = useState([])

    useEffect(() => {
        if (optionImages.length > 0) {
            const initialPositions = optionImages.reduce((acc, image, index) => {
                if (!animatedValues[image.id]) {
                    acc[image.id] = {
                        animatedValue: new Animated.ValueXY({
                            x: calculateInitialPosition(index).left,
                            y: calculateInitialPosition(index).top,
                        }),
                        initialPosition: {
                            x: calculateInitialPosition(index).left,
                            y: calculateInitialPosition(index).top,
                        },
                    }
                } else {
                    acc[image.id] = animatedValues[image.id]
                }
                return acc
            }, {})
            setAnimatedValues(initialPositions)
        }
    }, [optionImages])
    const handleShakeKey = () => {
        setShakeKey(shakeKey + 1)
    }

    const chooseParts = (images, colorPriority) => {
        if (!images || images.length === 0) {
            console.warn('No hay imágenes disponibles para seleccionar.')
            return []
        }

        const choosedImages = []
        const maxImages = Math.min(Max, images.length)

        if (colorPriority) {
            const prioritizedImages = images.filter(
                image => image.color === colorPriority
            )

            const numToAdd = Math.min(1, prioritizedImages.length)
            for (let i = 0; i < numToAdd; i++) {
                choosedImages.push(prioritizedImages[i])
                const indexToRemove = images.indexOf(prioritizedImages[i])
                if (indexToRemove > -1) {
                    images.splice(indexToRemove, 1)
                }
            }
        }

        while (choosedImages.length < maxImages) {
            const randomIndex = getRandom(images.length)
            choosedImages.push(images[randomIndex])
            images.splice(randomIndex, 1)
        }

        return choosedImages
    }

    const chooseCorrectColor = () => {
        if (!optionImages || optionImages.length === 0) {
            setCorrectColor('black')
            setCorrectColorCantity(0)
            return
        }

        const randomIndex = getRandom(optionImages.length)
        const choosedColor = optionImages[randomIndex].color || 'black'
        setCorrectColor(choosedColor)
    }

    const checkCorrectColorCantity = images => {
        const cantity = images.filter(i => i.color === correctColor).length
        setCorrectColorCantity(cantity)
    }

    const getOptionsImagesAndChoose = () => {
        const imageRecollection = config.options
            .map(option => ({
                image: option.image,
                color: option.color,
                id: option.id,
            }))
            .sort(() => Math.random() - 0.5)
        const choosed = chooseParts(imageRecollection, correctColorProp)
        setOptionImages(choosed)
    }

    const asignColor = async () => {
        setCorrectColor(correctColorProp || 'black')
        checkCorrectColorCantity(optionImages)
    }

    useEffect(() => {
        if (correctColorProp) {
            asignColor()
        } else {
            chooseCorrectColor()
        }
    }, [isLoaded])

    const build = async () => {
        getOptionsImagesAndChoose()
        setIsLoaded(true)
    }

    useEffect(() => {
        const buildGame = async () => {
            await build()
            setIsLoaded(true)
        }
        buildGame()

        return () => {
            // Limpieza al desmontar
            setOptionImages([])
            setCorrectAnswers([])
        }
    }, [])

    useEffect(() => {
        checkCorrectColorCantity(optionImages)
    }, [correctColor])

    const calculateInitialPosition = index => {
        const radius = 100
        const center = { x: radius, y: radius }
        const itemWidth = 50
        const itemHeight = 50
        const totalItems = Math.min(optionImages.length, 10)
        const angle = (2 * Math.PI * index) / totalItems

        const left = center.x + radius * Math.cos(angle) - itemWidth / 2 - 100
        const top = center.y + radius * Math.sin(angle) - itemHeight / 2 - 200

        return {
            left,
            top: Math.max(top, 0),
        }
    }
    //region Evaluation
    const handleEvaluation = (x, y, object) => {
        Speech.stop()
        let isCorrect
        if (isHoveringReference(x, y)) {
            isCorrect = onHover(object)
        }
        const { animatedValue, initialPosition } = animatedValues[object.id]
        Animated.timing(animatedValue, {
            toValue: { x: initialPosition.x, y: initialPosition.y },
            duration: 500,
            useNativeDriver: false,
        }).start()
    }

    const onHover = object => {
        if (object.color !== correctColor) {
            onSelect(false, object.id, false)
            return false
        }

        const updatedAnswers = [...correctAnswers, object.id]
        setCorrectAnswers(updatedAnswers)

        const isComplete = updatedAnswers.length === correctColorCantity

        onSelect(true, object.id, isComplete)
        setImagesOnBlender([...imagesOnBlender, object])
        handleShakeKey()

        if (!isComplete) {
            setOptionImages(optionImages.filter(img => img.id !== object.id))
        }
        return true
    }

    const isHoveringReference = (imageX, imageY) => {
        if (!imageLayout) return false

        const { x, y, width, height } = imageLayout

        return (
            imageX >= x && imageX <= x + width && imageY >= y && imageY <= y + height
        )
    }

    const handlePanResponderMove = (index, gestureState) => {
        const { animatedValue } = animatedValues[index]
        let imageX = gestureState.moveX - referenceLayout.x - dragOffset.current.x
        let imageY = gestureState.moveY - referenceLayout.y - dragOffset.current.y
        animatedValue.setValue({ x: imageX, y: imageY })
    }

    const onReferenceLayout = event => {
        const { x, y, width, height } = event.nativeEvent.layout
        setReferenceLayout({ x, y, width, height })
    }

    const onImageLayout = event => {
        const { x, y, width, height } = event.nativeEvent.layout
        setImageLayout({ x, y, width, height })
    }

    const colors = {
        green: 'verde',
        yellow: 'amarillo',
        red: 'rojo',
        purple: 'morado',
        blue: 'azul',
        orange: 'naranja',
    }

    return (
        <View
            onLayout={onReferenceLayout}
            style={[styles.gameContainer, { position: 'relative' }]}
        >
            <Text
                style={{ fontFamily: 'Ocean', margin: 0, left: '10%', fontSize: 17 }}
            >
                Lleva hacia la licuadora todas las frutas de color:{'  '}
                <Text
                    style={{
                        color: correctColor || 'black',
                        textShadowColor: 'black',
                        textShadowOffset: { width: -1, height: 1 },
                        textShadowRadius: 1,
                    }}
                >
                    {colors[correctColor] || 'color no definido'}
                </Text>
            </Text>
            <View style={{ flexDirection: 'row', gap: 80, marginTop: 40 }}>
                <Blender
                    source={config.reference}
                    style={{ width: 200, height: 200 }}
                    onLayout={onImageLayout}
                    images={imagesOnBlender}
                    key={shakeKey}
                />
                <CircularLayout>
                    {optionImages.map((current, index) => {
                        const panResponder = PanResponder.create({
                            onStartShouldSetPanResponder: () => true,
                            onPanResponderGrant: (evt, gestureState) => {
                                dragOffset.current = {
                                    x:
                                        gestureState.x0 -
                                        animatedValues[current.id].animatedValue.x
                                            ._value,
                                    y:
                                        gestureState.y0 -
                                        animatedValues[current.id].animatedValue.y
                                            ._value,
                                }
                            },
                            onPanResponderMove: (evt, gestureState) => {
                                handlePanResponderMove(current.id, gestureState)
                            },

                            //region RELEASE
                            onPanResponderRelease: (evt, gestureState) => {
                                const { moveX, moveY, dx, dy } = gestureState
                                const { animatedValue, initialPosition } =
                                    animatedValues[current.id]
                                //nueva estructura
                                if (Math.abs(dx) > 10 || Math.abs(dy) > 10) {
                                    handleEvaluation(moveX, moveY, current)
                                } else {
                                    const { animatedValue, initialPosition } =
                                        animatedValues[current.id]
                                    Animated.timing(animatedValue, {
                                        toValue: {
                                            x: initialPosition.x,
                                            y: initialPosition.y,
                                        },
                                        duration: 300,
                                        useNativeDriver: false,
                                    }).start()
                                }
                            },
                        })

                        return (
                            <Animated.View
                                key={current.id}
                                style={[
                                    {
                                        position: 'absolute',
                                        width: 50,
                                        height: 50,
                                        transform: [
                                            {
                                                translateX:
                                                    animatedValues[current.id]
                                                        ?.animatedValue?.x || 0,
                                            },
                                            {
                                                translateY:
                                                    animatedValues[current.id]
                                                        ?.animatedValue?.y || 0,
                                            },
                                        ],
                                    },
                                ]}
                                {...panResponder.panHandlers}
                            >
                                <Image
                                    source={current.image}
                                    style={{ width: 50, height: 50 }}
                                />
                            </Animated.View>
                        )
                    })}
                </CircularLayout>
            </View>
        </View>
    )
}

const CelebrationPage = ({ navigation }) => {
    return (
        <TouchableOpacity
            style={StyleSheet.absoluteFill}
            onPress={() => navigation.navigate(RP.actividad3C)}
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

const Act2C = ({ navigation }) => {
    const [index, setIndex] = useState(0)
    const [shakeKey, setShakeKey] = useState(0)
    const handleShakeRef = useRef(null)
    const [insigniesScore, setInsigniesScore] = useState([0, 0, 0])
    const [score, setScore] = useState(0)
    const [corrects, setCorrects] = useState(0)
    const [incorrects, setIncorrects] = useState(0)
    const [errorCount, setErrorCount] = useState(0)
    const [totalError, setTotalErrors] = useState(0)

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
            '¡Increíble!',
            '¡Bravo! Acertaste',
            '¡Fantástico! Sigue demostrando tus habilidades.',
            '¡Genial! Lo estás haciendo excelente.',
        ]
        const randomChoosedMessage =
            congratulationMessages[getRandom(congratulationMessages.length)]
        await speak(randomChoosedMessage)
    }

    const giveScore = () => {
        if (totalError < 40) {
            setInsigniesScore(prev => {
                const newScore = [...prev]
                newScore[0] += 1
                return newScore
            })
        }
        if (totalError < 20) {
            setInsigniesScore(prev => {
                const newScore = [...prev]
                newScore[1] += 1
                return newScore
            })
        }
        if (totalError < 10) {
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
        setTotalErrors(totalError + 1)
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
        setErrorCount(0)
        giveCorrectMessage()
        setIndex(index + 1)
        handlePushKey()
        if (index == levelsProps.length - 1) giveScore()
    }

    const handleResponse = async (isAscerted, id, isCompleted) => {
        if (!isAscerted) {
            incorrect()
            return
        }
        if (!isCompleted) {
            giveCorrectMessage()
            return
        }
        correct()
    }

    const config = {
        reference: require('../../../assets/ActImg/blender.png'),
        options: [
            {
                id: 1,
                image: require('../../../assets/ActImg/apple.png'),
                color: 'red',
            },
            {
                id: 2,
                image: require('../../../assets/ActImg/avocado.png'),
                color: 'green',
            },
            {
                id: 3,
                image: require('../../../assets/ActImg/bananas.png'),
                color: 'yellow',
            },
            {
                id: 4,
                image: require('../../../assets/ActImg/blue-apple.png'),
                color: 'blue',
            },
            {
                id: 5,
                image: require('../../../assets/ActImg/blue-grapes.png'),
                color: 'blue',
            },
            {
                id: 6,
                image: require('../../../assets/ActImg/blueberries.png'),
                color: 'blue',
            },
            {
                id: 7,
                image: require('../../../assets/ActImg/cherries.png'),
                color: 'red',
            },
            {
                id: 8,
                image: require('../../../assets/ActImg/cramberries.png'),
                color: 'red',
            },
            {
                id: 9,
                image: require('../../../assets/ActImg/green-apple.png'),
                color: 'green',
            },
            {
                id: 10,
                image: require('../../../assets/ActImg/green-grapes.png'),
                color: 'green',
            },
            {
                id: 11,
                image: require('../../../assets/ActImg/kiwi.png'),
                color: 'green',
            },
            {
                id: 12,
                image: require('../../../assets/ActImg/lemon.png'),
                color: 'green',
            },
            {
                id: 13,
                image: require('../../../assets/ActImg/mango.png'),
                color: 'yellow',
            },
            {
                id: 14,
                image: require('../../../assets/ActImg/orange-mango.png'),
                color: 'orange',
            },
            {
                id: 15,
                image: require('../../../assets/ActImg/orange-mandarina.png'),
                color: 'orange',
            },
            {
                id: 16,
                image: require('../../../assets/ActImg/orange.png'),
                color: 'orange',
            },
            {
                id: 17,
                image: require('../../../assets/ActImg/passion-fruit.png'),
                color: 'yellow',
            },
            {
                id: 18,
                image: require('../../../assets/ActImg/pear.png'),
                color: 'green',
            },
            {
                id: 19,
                image: require('../../../assets/ActImg/pineapple.png'),
                color: 'yellow',
            },
            {
                id: 20,
                image: require('../../../assets/ActImg/plum.png'),
                color: 'red',
            },
            {
                id: 21,
                image: require('../../../assets/ActImg/purple-fruit.png'),
                color: 'purple',
            },
            {
                id: 22,
                image: require('../../../assets/ActImg/purple-grapes.png'),
                color: 'purple',
            },
            {
                id: 23,
                image: require('../../../assets/ActImg/raspberry.png'),
                color: 'red',
            },
            {
                id: 24,
                image: require('../../../assets/ActImg/strawberry.png'),
                color: 'red',
            },
            {
                id: 25,
                image: require('../../../assets/ActImg/yellow-apple.png'),
                color: 'yellow',
            },
            {
                id: 26,
                image: require('../../../assets/ActImg/yellow-lemon.png'),
                color: 'yellow',
            },
            {
                id: 27,
                image: require('../../../assets/ActImg/zarzamora.png'),
                color: 'purple',
            },
        ],
    }

    const levelsProps = ['green', 'yellow', 'red', 'blue', 'orange', 'purple']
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
                    Actividad 2: ¡Licuadora Arcoíris!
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
                    {index < levelsProps.length ? (
                        <BuildClasificationGame
                            config={config}
                            onSelect={handleResponse}
                            correctColorProp={levelsProps[index]}
                            Max={index + 2}
                        />
                    ) : (
                        <CelebrationPage navigation={navigation} />
                    )}
                </Animatable.View>
                <BlurView intensity={200} style={styles.blurPuntaje}>
                    <TouchableOpacity
                                                onPress={() => {
                                                navigation.navigate(RP.actividad3C)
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
            <View style={{ alignSelf: 'flex-end' }}>
                {/* <TouchableOpacity
                    style={styles.cajaBoton}
                    onPress={() => {
                        navigation.navigate('Actividad3C')
                    }}
                >
                    <Text style={styles.TextoBoton}>--►</Text>
                </TouchableOpacity> */}
            </View>
        </ImageBackground>
    )
}

//region STYLES
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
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
    gameContainer: {
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
    },
    imageOption: {
        width: 60,
        height: 60,
        margin: 10,
        borderWidth: 3,
        borderColor: 'transparent',
    },
    circularContainer: {
        width: 200,
        height: 200,
        borderRadius: 100,
        position: 'relative',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f0f0f0',
        overflow: 'hidden',
    },
    item: {
        width: 50,
        height: 50,
        borderRadius: 25,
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
        //marginLeft: 20,
        //alignSelf: 'flex-start',
        flexDirection: 'row',
        //alignItems: 'center',
        justifyContent: 'space-between',
        width: '90%',
        marginBottom: 5,
    },
    fruitOnBlender: {
        width: 50,
        height: 50,
        resizeMode: 'contain',
    },
})

export default Act2C
