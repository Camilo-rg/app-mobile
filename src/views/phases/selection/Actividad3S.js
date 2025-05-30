import React, { useState, useEffect } from 'react'
import {
    View,
    Image,
    Text,
    ImageBackground,
    TouchableOpacity,
    StyleSheet,
} from 'react-native'
import * as ScreenOrientation from 'expo-screen-orientation'
import { BlurView } from 'expo-blur'
import * as Animatable from 'react-native-animatable'
import LottieView from 'lottie-react-native'
import * as Speech from 'expo-speech'
import { imagenes } from '../../../components/assets'
import { RP } from '../../../utils/constants/routes.constants'
import * as NavigationBar from 'expo-navigation-bar'

const objetosAprendizaje = [
    {
        id: 'fruta',
        pregunta: '¿Cuál de los dos objetos es una fruta?',
        imagen: require('../../../assets/ActImg/fresa.png'),
        imagenIncorrecta: require('../../../assets/ActImg/pala.png'),
    },
    {
        id: 'carro',
        pregunta: '¿Cuál de los dos objetos es un carro?',
        imagen: require('../../../assets/ActImg/carro.png'),
        imagenIncorrecta: require('../../../assets/ActImg/no-carro.png'),
    },
    {
        id: 'libro',
        pregunta: '¿Cuál de los dos objetos es un libro?',
        imagen: require('../../../assets/ActImg/libro.png'),
        imagenIncorrecta: require('../../../assets/ActImg/no-libro.png'),
    },
    {
        id: 'bota',
        pregunta: '¿Cuál de los dos objetos es una bota?',
        imagen: require('../../../assets/ActImg/bota.png'),
        imagenIncorrecta: require('../../../assets/ActImg/no-bota.png'),
    },
]

const Act3S = ({ navigation }) => {
    const [currentLevel, setCurrentLevel] = useState(0)
    const [errores, setErrores] = useState(0)
    const [showCelebration, setShowCelebration] = useState(false)
    const [textMessage, setTextMessage] = useState('')
    const [titleMessage, setTitleMessage] = useState('')
    const [estampillasAmarillas, setEstampillasAmarillas] = useState(0)
    const [estampillasAzules, setEstampillasAzules] = useState(0)
    const [estampillasMoradas, setEstampillasMoradas] = useState(0)
    const [nivelActual, setNivelActual] = useState(null)

    // Generar nivel aleatorio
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
        navigation.setOptions({
            headerShown: false,
        })
        NavigationBar.setVisibilityAsync('hidden');
        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE)
        const primerNivel = generarNivelAleatorio()
        setNivelActual(primerNivel)
        mostrarMensaje(primerNivel.pregunta, 5000)
        setTitleMessage(primerNivel.pregunta)

        return () => {
            ScreenOrientation.unlockAsync()
        }
    }, [])

    const mostrarMensaje = (mensaje, time) => {
        setTextMessage(mensaje)
        Speech.speak(mensaje, {
            language: 'es-ES',
            voice: 'es-es-x-ana#female_2-local',
            rate: 1,
            pitch: 1,
            volume: 5,
        })

        setTimeout(() => {
            setTextMessage('')
        }, time)
    }

    // Mezclar array

    const handleSelection = selectedId => {
        if (selectedId === nivelActual.correct) {
            // Opción correcta
            if (currentLevel < objetosAprendizaje.length - 1) {
                if (currentLevel === 0) {
                    setEstampillasAmarillas(prev => prev + 1)
                } else if (currentLevel === 1) {
                    setEstampillasAzules(prev => prev + 1)
                } else {
                    setEstampillasMoradas(prev => prev + 1)
                }
                mostrarMensaje('Muy bien!', 2000)
                setCurrentLevel(prev => prev + 1)
                const siguienteNivel = generarNivelAleatorio()
                setNivelActual(siguienteNivel)
                mostrarMensaje(siguienteNivel.pregunta, 5000)
                setTitleMessage(siguienteNivel.pregunta)
            } else {
                // Juego terminado
                setShowCelebration(true)
                mostrarMensaje('¡Excelente, muy bien hecho!', 2000)
            }
        } else {
            // Opción incorrecta
            if (errores >= 9) {
                setErrores(0)
                if (currentLevel > 0) {
                    setCurrentLevel(prev => prev - 1)
                }
                const reiniciarNivel = generarNivelAleatorio()
                setNivelActual(reiniciarNivel)
                mostrarMensaje('Intentémoslo de nuevo', 3000)
                mostrarMensaje(reiniciarNivel.pregunta, 5000)
                setTitleMessage(reiniciarNivel.pregunta)
            } else {
                setErrores(prev => prev + 1)
                if (errores % 3 === 0) mostrarMensaje('Intenta de nuevo', 2000)
            }
        }
    }

    // Animaciones
    const animaciones = {
        pulso: {
            animation: 'pulse',
            duration: 1000,
            easing: 'ease-in-out',
            iterationCount: 'infinite',
        },
    }

    return (
        <ImageBackground
            source={require('../../../assets/Actfondos/wallpaper7.png')}
            style={styles.container}
        >
            {showCelebration ? (
                
                <View style={styles.celebracionContainer}>
                    <TouchableOpacity onPress={() => navigation.navigate(RP.actividad4S)}>
                    <LottieView
                        source={require('../../../../src/components/Celebration.json')}
                        autoPlay
                        loop
                        style={{ width: 500, height: 340 }}
                    />
                    <Animatable.Text
                        animation='bounceIn'
                        duration={3000}
                        style={styles.textoCelebracion}
                    >
                        ¡Felicidades Lo lograste!
                    </Animatable.Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <>
                    <View style={{ marginLeft: 46, alignSelf: 'flex-start' }}>
                        <Text style={styles.instructions1}>
                            Actividad 3: Selector inteligente
                        </Text>
                    </View>
                    <View style={styles.innerContainer}>
                        {textMessage && (
                            <View style={styles.contenedorBocina}>
                                <Image
                                    style={styles.bocina}
                                    source={require('../../../assets/bocina.png')}
                                />
                                <Text style={styles.bocinaText}>{textMessage}</Text>
                            </View>
                        )}

                        <View style={styles.contenedorActividad}>
                            <Text style={styles.instructions2}>{titleMessage}</Text>
                            {nivelActual &&
                                nivelActual.options.map(option => (
                                    <TouchableOpacity
                                        key={option.id}
                                        style={styles.opcionesContainer}
                                        onPress={() => handleSelection(option.id)}
                                    >
                                        <Animatable.View {...animaciones.pulso}>
                                            <Image
                                                source={option.imagen}
                                                style={styles.opcionesImagen}
                                            />
                                        </Animatable.View>
                                    </TouchableOpacity>
                                ))}
                        </View>

                        <BlurView intensity={200} style={styles.blurPuntaje}>
                            <TouchableOpacity
                                                        onPress={() => {
                                                            navigation.navigate(RP.actividad4S)
                                                        }}
                                                    >
                            <View>
                                <Text style={styles.txtpuntaje}>PUNTAJE</Text>
                            </View>
                            </TouchableOpacity>
                            <View style={styles.viewScore}>
                                <Text style={{ fontSize: 40 }}>
                                    {currentLevel + 1}
                                </Text>
                            </View>

                            {[
                                {
                                    color: 'Amarilla',
                                    estampillas: estampillasAmarillas,
                                },
                                { color: 'Azul', estampillas: estampillasAzules },
                                { color: 'Morada', estampillas: estampillasMoradas },
                            ].map(({ color, estampillas }) => (
                                <View style={{ flexDirection: 'row' }} key={color}>
                                    <View>
                                        <Image
                                            style={styles.estampillas}
                                            source={imagenes[`estampilla${color}`]}
                                        />
                                    </View>
                                    <View
                                        style={{
                                            alignSelf: 'flex-end',
                                            flexDirection: 'row',
                                        }}
                                    >
                                        <Text style={styles.txtPuntajeInterno}>
                                            {' '}
                                            x{' '}
                                        </Text>
                                        <Text style={styles.txtPuntajeInterno}>
                                            {estampillas}
                                        </Text>
                                    </View>
                                </View>
                            ))}

                            <View style={{ flexDirection: 'row' }}>
                                <Text
                                    style={[
                                        styles.txtpuntaje,
                                        { fontSize: 18, color: 'red' },
                                    ]}
                                >
                                    Intentos{' '}
                                </Text>
                                <Text
                                    style={[
                                        styles.txtPuntajeInterno,
                                        { fontSize: 20, color: 'red' },
                                    ]}
                                >
                                    x {errores}
                                </Text>
                            </View>
                        </BlurView>
                    </View>
                </>
            )}

            {/* <View style={{ alignSelf: 'flex-end' }}>
                <TouchableOpacity
                    style={styles.cajaBoton}
                    onPress={() => navigation.navigate(RP.actividad4S)}
                >
                    <Text style={styles.TextoBoton}>--►</Text>
                </TouchableOpacity>
            </View> */}
        </ImageBackground>
    )
}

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
        color: '#f51',
        textAlign: 'left',
    },
    innerContainer: {
        flex: 0.96,
        justifyContent: 'space-between',
        flexDirection: 'row',
        width: '90%',
    },
    instructions2: {
        fontSize: 20,
        fontWeight: 'semibold',
        position: 'absolute',
        bottom: 5,
        left: '25%',
        //textAlignVertical: 'left',
    },

    // region ACTIVIDAD
    contenedorActividad: {
        flex: 0.78,
        backgroundColor: '#fff',
        borderRadius: 30,
        borderStyle: 'dashed',
        borderWidth: 2,
        borderColor: '#5f9ea0',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        position: 'relative',
        padding: 20,
    },

    // region OPCIONES
    opcionesContainer: {
        width: '35%',
        aspectRatio: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 15,
        borderWidth: 2,
        borderColor: '#5f9ea0',
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        overflow: 'hidden',
    },
    opcionesImagen: {
        width: 150,
        //height: '100%',
        resizeMode: 'contain',
    },

    // region PUNTAJE
    blurPuntaje: {
        flex: 0.2,
        overflow: 'hidden',
        borderRadius: 30,
        alignItems: 'center',
        borderStyle: 'dashed',
        borderWidth: 2,
        borderColor: '#5f9ea0',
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

    // region BOCINA
    contenedorBocina: {
        zIndex: 2,
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 5,
        marginLeft: 10,
        position: 'absolute',
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        borderRadius: 15,
        padding: 5,
    },
    bocina: {
        width: 30,
        height: 30,
    },
    bocinaText: {
        fontSize: 15,
        borderWidth: 1,
        borderColor: 'black',
        backgroundColor: 'white',
        paddingHorizontal: 10,
        marginLeft: 10,
        borderRadius: 8,
    },

    // region CELEBRACION
    celebracionContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
    },
    textoCelebracion: {
        fontSize: 40,
        fontFamily: 'Akaju',
        color: '#da70d6',
        textAlign: 'center',
        marginTop: -50,
    },
})

export default Act3S
