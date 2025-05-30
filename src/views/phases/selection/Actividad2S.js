import { useEffect, useRef, useState } from 'react'
import {
    StyleSheet,
    Text,
    View,
    Image,
    ImageBackground,
    TouchableOpacity,
} from 'react-native'
import { useFonts } from 'expo-font'
import * as ScreenOrientation from 'expo-screen-orientation'
import { BlurView } from 'expo-blur'
import * as Animatable from 'react-native-animatable'
import { Audio } from 'expo-av'
import * as Speech from 'expo-speech'
import LottieView from 'lottie-react-native'
import { RP } from '../../../utils/constants/routes.constants'

/**
 * Componente reutilizable para la construccion del juego de seleccion
 * @param config {Objeto que contiene Array de imagenes y Array de sonidos Junto a una funcion de seleccion}
 * @param levelInfo {Entero que define el numero de imagenes que tomara el componente para construir el juego}
 * @param giveWelcomeEnable {Booleano para definir si el componente reproduce el mensaje de bienvenida}
 **/

const BuildSelectionGame = ({ config, levelInfo, giveWelcomeEnable = true }) => {
    const [sound, setSound] = useState(null)
    const [selectedImage, setSelectedImage] = useState(null)
    const [isDisabled, setIsDisabled] = useState(true)
    const [images, setImages] = useState([])
    const [correctId, setCorrectId] = useState(0)

    //mensaje de bienvenida

    const giveWelcome = () => {
        return new Promise((resolve, reject) => {
            const welcomeMessage =
                '¡Hola, niños! Bienvenidos al juego del descubrimiento del oído, escuchen atentamente los siguientes sonidos y pulsen sobre el objeto que creen que lo esta haciendo. '
            Speech.speak(welcomeMessage, {
                language: 'es-ES',
                pitch: 1.0,
                rate: 1.0,
                onDone: () => resolve(),
                onError: error => reject(error),
            })
        })
    }

    //Funcion general para reproducir sonidos
    async function playSound() {
        if (sound) {
            await sound.unloadAsync()
        }

        console.log('config.sounds:', config.sounds)
        console.log('correctId:', correctId)

        if (!Array.isArray(config.sounds)) {
            console.error('config.sounds no es un array válido')
            return
        }

        const soundObj = config.sounds.find(s => s.id === correctId)

        if (!soundObj || !soundObj.sound) {
            console.error('Sound not found for the correct ID:', correctId)
            return
        }
        console.log('Intentando reproducir sonido:', soundObj.sound)

        try {
            const { sound: newSound } = await Audio.Sound.createAsync(soundObj.sound)
            setSound(newSound)
            await newSound.playAsync()
        } catch (error) {
            console.error('Error a reproducir el sonido:', error)
        }
    }

    /*Secuencia para reproducir en caso de que este habilidatado,
   el mensaje de bienvenida y posteriormente el sonido de la prueba*/

    const initialSounds = async () => {
        giveWelcomeEnable && (await giveWelcome())
        await new Promise(resolve =>
            setTimeout(resolve, giveWelcomeEnable ? 2000 : 4000)
        )
        await playSound()
        setIsDisabled(false)
    }

    //Funcion para seleccionar las imagenes

    const handleImageSelection = (selectedImage, correctId) => {
        if (isDisabled) return

        setIsDisabled(true)
        setTimeout(() => setIsDisabled(false), 1000)

        if (!selectedImage || selectedImage.id !== correctId) {
            setSelectedImage(null)
            config.onSelect(selectedImage, correctId)
        } else {
            setSelectedImage(selectedImage)
            config.onSelect(selectedImage, correctId)
        }
    }

    /*Funcion principal para la construccion del juego, esta funcion toma aleatoriamente imagenes del
  array de images pasado en config, tomando un id aleatorio para asignar la imagen y sonido con esa ID
  como el objeto correcto*/

    const build = () => {
        const randomSelection = []
        const availableImages = [...config.imagesInfo]

        for (let i = 0; i < levelInfo; i++) {
            if (availableImages.length === 0) break

            const randomIndex = Math.floor(Math.random() * availableImages.length)
            const randomImageSelection = availableImages[randomIndex]

            randomSelection.push(randomImageSelection)
            availableImages.splice(randomIndex, 1)
        }

        setImages(randomSelection)

        const finalImage =
            randomSelection[Math.floor(Math.random() * randomSelection.length)]
        setCorrectId(finalImage.id)
    }

    useEffect(() => {
        build()
    }, [levelInfo])

    useEffect(() => {
        if (correctId === 0) return
        initialSounds()
    }, [correctId])

    return (
        <ImageBackground
            source={require('../../../assets/Actfondos/wallpaper4.png')}
            style={styles.gameBackground}
        >
            <TouchableOpacity onPress={() => !isDisabled && playSound()}>
                <Image
                    source={require('../../../assets/bocina.png')}
                    style={styles.soundIcon}
                />
            </TouchableOpacity>
            <View style={styles.imageContainer}>
                {images.map(imageInfo => (
                    <TouchableOpacity
                        key={imageInfo.id}
                        onPress={() => handleImageSelection(imageInfo, correctId)}
                        disabled={isDisabled}
                        style={{ width: '25%' }}
                    >
                        <Image
                            source={imageInfo.image}
                            style={[
                                styles.imageOption,
                                selectedImage &&
                                    imageInfo.id === correctId &&
                                    styles.imageSelected,
                            ]}
                        />
                    </TouchableOpacity>
                ))}
            </View>
        </ImageBackground>
    )
}

/*Funcion principal donde se definen los datos y el bucle del componente de construccion de juego*/

const Act2S = ({ navigation }) => {
    const [score, setScore] = useState(0)
    const [index, setIndex] = useState(0)
    const [insigniesScore, setInsigniesScore] = useState([0, 0, 0])
    const [errorCount, setErrorCount] = useState(0)
    const [isBegin, setIsBegin] = useState(true)
    const handleShakeRef = useRef(null)
    const [shakeKey, setShakeKey] = useState(0)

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

    const giveIncorrectMessage = () => {
        return new Promise((resolve, reject) => {
            const incorrectMessages = [
                'Oops, esa no es la imagen correcta, ¡Inténtalo de nuevo!',
                'No es la correcta, ¡vuelve a intentarlo!',
                '¡Casi! Pero esa no es la imagen correcta. Intenta otra vez.',
            ]
            const message =
                incorrectMessages[
                    Math.floor(Math.random() * incorrectMessages.length)
                ]
            Speech.speak(message, {
                language: 'es-ES',
                pitch: 1.0,
                rate: 1.0,
                onDone: () => resolve(),
                onError: error => reject(error),
            })
        })
    }

    const giveCorrectMessage = () => {
        return new Promise((resolve, reject) => {
            const correctMessages = [
                'Muy bien, pasemos a la siguiente prueba.',
                'Has acertado. Ahora vamos a la siguiente.',
                '¡Correcto! Sigamos con otra prueba.',
            ]
            const message =
                correctMessages[Math.floor(Math.random() * correctMessages.length)]
            Speech.speak(message, {
                language: 'es-ES',
                pitch: 1.0,
                rate: 1.0,
                onDone: () => resolve(),
                onError: error => reject(error),
            })
        })
    }

    const incorrect = () => {
        giveIncorrectMessage()

        setErrorCount(prevErrorCount => {
            const newErrorCount = prevErrorCount + 1

            if (newErrorCount >= 10) {
                setIndex(0)
                setIsBegin(false)
                setShakeKey(prevKey => prevKey + 1)
                setTimeout(() => {
                    if (handleShakeRef.current) {
                        handleShake(handleShakeRef.current)
                    }
                }, 100)
                return 0
            }

            return newErrorCount
        })
    }

    const correct = () => {
        giveCorrectMessage()
        setScore(score + 1)
        setIndex(index => {
            const newIndex = index + 1
            console.log('Nivel actualizado:', newIndex)
            if (newIndex >= levels.length) {
                congratulations()
            }
            return newIndex
        })

        if (index === 1) {
            setInsigniesScore(prevState => {
                const newScores = [...prevState]
                newScores[0] += 1
                return newScores
            })
        } else if (index >= 2 && index <= 3) {
            setInsigniesScore(prevState => {
                const newScores = [...prevState]
                newScores[1] += 1
                return newScores
            })
        } else if (index >= 4 && index <= 5) {
            setInsigniesScore(prevState => {
                const newScores = [...prevState]
                newScores[2] += 1
                return newScores
            })
        }
    }

    const handleImageSelection = (selectedImage, correctId) => {
        stopTalking()
        if (selectedImage.id !== correctId) {
            incorrect()
            return
        }
        correct()
    }

    const config = {
        imagesInfo: [
            { id: 1, image: require('../../../assets/ActImg/elephant.png') },
            { id: 2, image: require('../../../assets/ActImg/tiger.png') },
            { id: 3, image: require('../../../assets/ActImg/taxi.png') },
            { id: 4, image: require('../../../assets/ActImg/truck.png') },
            { id: 5, image: require('../../../assets/ActImg/dog.png') },
            { id: 6, image: require('../../../assets/ActImg/cat.png') },
            { id: 7, image: require('../../../assets/ActImg/bird.png') },
        ],
        sounds: [
            { id: 1, sound: require('../../../assets/sounds/elephant.mp3') },
            { id: 2, sound: require('../../../assets/sounds/tiger.mp3') },
            { id: 3, sound: require('../../../assets/sounds/car.mp3') },
            { id: 4, sound: require('../../../assets/sounds/truck.mp3') },
            { id: 5, sound: require('../../../assets/sounds/dog.mp3') },
            { id: 6, sound: require('../../../assets/sounds/cat.mp3') },
            { id: 7, sound: require('../../../assets/sounds/bird.mp3') },
        ],
        onSelect: handleImageSelection,
    }

    const estampillasImages = {
        amarillo: require('../../../assets/estampillas/estampillaAmarilla.png'),
        azul: require('../../../assets/estampillas/estampillaAzul.png'),
        morado: require('../../../assets/estampillas/estampillaMorada.png'),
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

    const congratulations = () => {
        return new Promise((resolve, reject) => {
            const message = 'Felicidades, has completado la Etapa con éxito!'
            Speech.speak(message, {
                language: 'es-ES',
                pitch: 1.0,
                rate: 1.0,
                onDone: () => resolve(),
                onError: error => reject(error),
            })
        })
    }

    const stopTalking = () => {
        Speech.stop()
    }

    const levels = [3, 3, 4, 4, 6]

    return (
        <ImageBackground
            source={require('../../../assets/Actfondos/wallpaper1.png')}
            style={styles.container}
        >
            <View style={styles.header}>
                <Text style={styles.instructions1}>
                    Actividad 2: Descubrimiento del oído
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
                <View style={styles.contenedorActividad}>
                    <Animatable.View
                        ref={handleShakeRef}
                        key={shakeKey}
                        animation='fadeIn'
                        duration={500}
                    >
                        {index < levels.length ? (
                            <BuildSelectionGame
                                key={index}
                                config={config}
                                levelInfo={levels[index]}
                                giveWelcomeEnable={isBegin && index == 0}
                            />
                        ) : (
                            <View style={StyleSheet.absoluteFill}>
                                <TouchableOpacity
                                    style={StyleSheet.absoluteFill}
                                    onPress={() =>
                                        navigation.navigate(RP.actividad3S)
                                    }
                                >
                                    <BlurView
                                        intensity={100}
                                        style={StyleSheet.absoluteFill}
                                    >
                                        <LottieView
                                            source={require('../../../../src/components/Celebration.json')}
                                            autoPlay
                                            loop
                                            style={styles.lottie}
                                        />
                                        <Text style={styles.floatingText}>
                                            ¡Felicidades! Lo lograste!
                                        </Text>
                                    </BlurView>
                                </TouchableOpacity>
                            </View>
                        )}
                    </Animatable.View>
                </View>
                <BlurView intensity={200} style={styles.blurPuntaje}>
                    <TouchableOpacity
                                                onPress={() => {
                                                    navigation.navigate(RP.selection.three)
                                                }}
                                            >
                    <Text style={styles.txtpuntaje}>PUNTAJE</Text>
                    </TouchableOpacity>
                    <View style={styles.viewScore}>
                        <Text style={{ fontSize: 40 }}>{score}</Text>
                    </View>
                    {['amarillo', 'azul', 'morado'].map((color, index) => (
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
                                    {insigniesScore[index]}
                                </Text>
                            </View>
                        </View>
                    ))}
                </BlurView>
            </View>
            {/* <TouchableOpacity
                style={styles.cajaBoton}
                onPress={() => navigation.navigate('Actividad3S')}
            >
                <Text style={styles.TextoBoton}>--►</Text>
            </TouchableOpacity> */}
        </ImageBackground>
    )
}

//region ESTILOS

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFF',
    },
    header: {
        marginLeft: 45,        
        alignSelf: 'flex-start',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '90%',
        marginBottom: 5,
//        borderWidth: 2,
    },
    instructions1: {
        fontSize: 30,
        fontFamily: 'Akaju',
        color: '#da70d6',
        textAlign: 'left',
    },
    innerContainer: {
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
        width: '90%',
    },
    gameBackground: {
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        resizeMode: 'contain',
    },
    imageContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
        flexWrap: 'wrap',
        height: 'auto',
    },
    blurPuntaje: {
        flex: 0.2,
        overflow: 'hidden',
        borderRadius: 30,
        alignItems: 'center',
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
        alignSelf: 'flex-end',
        marginRight: 20,
    },
    TextoBoton: {
        textAlign: 'center',
        color: 'white',
        fontWeight: 'bold',
        fontSize: 20,
    },
    soundIcon: {
        width: 50,
        height: 50,
    },
    imageOption: {
        width: 110,
        height: 110,
        margin: 10,
        borderWidth: 3,
        borderColor: 'transparent',
    },
    imageSelected: {
        borderColor: 'green',
        borderWidth: 1,
        transform: [{ scale: 1.1 }],
        shadowColor: 'rgba(0, 255, 0, 0.8)',
        shadowOffset: { width: 0, height: 0 },
        shadowRadius: 10,
        shadowOpacity: 1,
        //elevation: 10,
        opacity: 0.9,
        //animation: 'shine 1s ease-in-out infinite',
        borderRadius: 20,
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
        marginRight: 30,
    },
    lottie: { width: 700, height: 700 },
    floatingText: {
        fontSize: 30,
        fontWeight: 'bold',
        color: 'black',
        textAlign: 'center',
        position: 'absolute', // Asegura que el texto se posicione sobre la animación
        top: '40%', // Ajusta según lo necesites
        left: '50%', // Centra horizontalmente
        transform: [{ translateX: 150 }], // Ajusta para centrar el texto con un valor de desplazamiento
        zIndex: 10, // Asegura que el texto esté por encima de la animación
    },
})

export default Act2S
