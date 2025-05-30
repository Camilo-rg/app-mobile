import React, { useState, useEffect, useRef } from 'react'
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    Alert,
    StyleSheet,
    ImageBackground,
    Animated,
    Easing,
} from 'react-native'
import * as Speech from 'expo-speech'
import * as ScreenOrientation from 'expo-screen-orientation'
import { BlurView } from 'expo-blur'
import LottieView from 'lottie-react-native'
import * as Animatable from 'react-native-animatable'
import { RP } from '../../../utils/constants/routes.constants'


const bear = require('../../../assets/ActImg/bear.png')
const sueter = require('../../../assets/ActImg/sueter.png')
const lapiz = require('../../../assets/ActImg/lapiz.png')
const bus = require('../../../assets/ActImg/vehiculo4.png')
const pelota = require('../../../assets/ActImg/juguetes_obj2.png')
const cow = require('../../../assets/ActImg/vaca.png')
const manguera = require('../../../assets/ActImg/hose.png')
const telefono = require('../../../assets/ActImg/phone.png')
const buso = require('../../../assets/ActImg/papa_obj1.png')
const sofa = require('../../../assets/ActImg/Act1-Silla.png')
const fresas = require('../../../assets/ActImg/Act2-Fresa.png')
const casa = require('../../../assets/ActImg/lugar1.png')
const purina = require('../../../assets/ActImg/purina.png')
const auto = require('../../../assets/ActImg/vehiculo3.png')
const dog = require('../../../assets/ActImg//doghungry.png')
const girlcold = require('../../../assets/ActImg//girlcold.png')
const kid = require('../../../assets/ActImg//kid.png')
const familia = require('../../../assets/ActImg//familia.png')
const fondo = require('../../../assets/Actfondos/wallpaper3.png')

// Bloqueo de orientación a horizontal
const bloquearOrientacionHorizontal = async () => {
    await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE)
    return () => {
        ScreenOrientation.unlockAsync()
    }
}

const InteractiveImage = ({ level, textData }) => {
    return (
        <View style={styles.imageContainer}>
            <Image source={textData[level][0].image} style={styles.image} />

            <View style={styles.textWithIconContainer}>
                <Text style={styles.textData}>{textData[level][0].text}</Text>

                <TouchableOpacity
                    style={styles.soundButton}
                    onPress={() => Speech.speak(textData[level][0].text)}
                >
                    <Text style={styles.soundIcon}>🔊</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const Act1S = ({ navigation }) => {
    const [level, setLevel] = useState(1)
    const [errors, setErrors] = useState(0)
    const [incorrectSelection, setIncorrectSelection] = useState(null)
    const [correctSelection, setCorrectSelection] = useState(null)
    const [showCelebration, setShowCelebration] = useState(false)
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const translateYAnim = useRef(new Animated.Value(100)).current;

    useEffect(() => {
        if (showCelebration) {
            fadeAnim.setValue(0);
            translateYAnim.setValue(100);
            Animated.parallel([
              Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 800,
                useNativeDriver: true,
                easing: Easing.inOut(Easing.ease),
              }),
              Animated.timing(translateYAnim, {
                toValue: 0,
                duration: 800,
                useNativeDriver: true,
                easing: Easing.out(Easing.ease),
              }),
            ]).start(() => {
                // Fase 2: rebote tipo gelatina
                Animated.sequence([
                  Animated.spring(translateYAnim, {
                    toValue: -10, // Sube un poco más
                    speed: 8,
                    bounciness: 20,
                    useNativeDriver: true,
                  }),
                  Animated.spring(translateYAnim, {
                    toValue: 5, // Baja un poco debajo del centro
                    speed: 6,
                    bounciness: 15,
                    useNativeDriver: true,
                  }),
                  Animated.spring(translateYAnim, {
                    toValue: 0, // Se estabiliza exactamente en el centro
                    speed: 5,
                    bounciness: 5,
                    useNativeDriver: true,
                  }),
                ]).start();
              });
            }
      }, [showCelebration]);

    
    useEffect(() => {
        navigation.setOptions({
            headerShown: false,
        })

        bloquearOrientacionHorizontal()
        iniciarActividad()
        return () => {
            ScreenOrientation.unlockAsync()
        }
    }, [])


    const textData = {
        1: [{ text: 'La niña tiene frio', image: girlcold }],
        2: [{ text: 'El perro tiene hambre', image: dog }],
        3: [{ text: 'El niño quiere jugar', image: kid }],
        4: [{ text: 'La familia quiere dar un paseo', image: familia }],
    }

    const levelsData = {
        1: [
            { name: 'Suéter', correct: true, image: sueter },
            { name: 'Oso de juguete', correct: false, image: bear },
        ],
        2: [
            { name: 'Purina', correct: true, image: purina },
            { name: 'Lápiz', correct: false, image: lapiz },
            { name: 'Casa', correct: false, image: casa },
        ],
        3: [
            { name: 'Bus escolar', correct: false, image: bus },
            { name: 'Fresas', correct: false, image: fresas },
            { name: 'Pelota', correct: true, image: pelota },
            { name: 'Vaca', correct: false, image: cow },
        ],
        4: [
            { name: 'Manguera', correct: false, image: manguera },
            { name: 'Teléfono', correct: false, image: telefono },
            { name: 'Buzo', correct: false, image: buso },
            { name: 'Sofá', correct: false, image: sofa },
            { name: 'Auto', correct: true, image: auto },
        ],
    }

    const iniciarActividad = () => {
        Speech.speak(textData[level][0].text, {
            language: 'es-ES',
            voice: 'es-es-x-ana#female_2-local',
            rate: 1.5,
            pitch: 1,
            volume: 1,
        })
    }
    const handleSelection = (isCorrect, index) => {
        if (isCorrect) {
            setCorrectSelection(index)
            setIncorrectSelection(null)
            if (level < 4) {
                setTimeout(() => {
                    setCorrectSelection(null)
                    setErrors(0)
                    setLevel(level + 1)
                    setIncorrectSelection(null)
                    if (textData[level + 1]) {
                        Speech.speak(textData[level + 1][0].text, {
                            language: 'es-ES',
                            voice: 'es-es-x-ana#female_2-local',
                            rate: 1.5,
                            pitch: 1,
                            volume: 1,
                        })
                    }
                }, 300)
            } else {
                setShowCelebration(true) // Muestra la celebración al pasar el último nivel
            }
        } else {
            setErrors(errors + 1)
            setIncorrectSelection(index)
            setCorrectSelection(null)
            if (errors >= 4) {
                setErrors(0)
                setLevel(level > 1 ? level - 1 : 1)
                setIncorrectSelection(null)
                setCorrectSelection(null)
                Alert.alert('Intenta de nuevo!', 'Vuelve al nivel anterior.')
                if (level - 1 >= 1 && textData[level - 1]) {
                    Speech.speak(textData[level - 1][0].text, {
                        language: 'es-ES',
                        voice: 'es-es-x-ana#female_2-local',
                        rate: 1.5,
                        pitch: 1,
                        volume: 1,
                    })
                }
            }
        }
    }

    const animaciones = {
        animation: 'rotate',
        duration: 3000,
        easing: 'linear',
        iterationCount: 'infinite',
    }

    return (
        <ImageBackground source={fondo} style={styles.container}>
            <View style={{ marginLeft: 40, alignSelf: 'flex-start' }}>
                <Text style={styles.instructions1}>
                    Actividad 1 : Decisiones divertidas
                </Text>
            </View>
            <View style={styles.innerContainer}>
                <View style={styles.activityContainer}>
                    <Text style={styles.header}>
                        Decide y escoge el objeto que consideres correcto.
                    </Text>
                    <View style={styles.levelContainer}>
                        <Text style={styles.levelText}>Nivel: {level}</Text>
                    </View>
                    <View style={styles.errorContainer}>
                        <Text style={styles.errorText}>Errores: {errors}</Text>
                    </View>
                    <InteractiveImage level={level} textData={textData} />
                    <View style={styles.optionsContainer}>
                        {levelsData[level].map((option, index) => (
                            <TouchableOpacity
                                key={index}
                                style={[
                                    styles.option,
                                    incorrectSelection === index &&
                                        styles.incorrectOption,
                                    correctSelection === index &&
                                        styles.correctOption,
                                ]}
                                onPress={() =>
                                    handleSelection(option.correct, index)
                                }
                            >
                                {option.image ? (
                                    <Image
                                        source={option.image}
                                        style={styles.optionImage}
                                    />
                                ) : (
                                    <Text>{option.name}</Text>
                                )}
                            </TouchableOpacity>
                        ))}
                    </View>

                    {showCelebration && (                        
                        <View style={StyleSheet.absoluteFill}>
                            <TouchableOpacity
                                style={StyleSheet.absoluteFill}
                                onPress={() => navigation.navigate(RP.actividad2S)}
                            >
                                <BlurView
                                    intensity={180}
                                    style={StyleSheet.absoluteFill}
                                >
                                    <LottieView
                                        source={require('../../../../src/components/Celebration.json')}
                                        autoPlay
                                        loop
                                        style={styles.lottie}
                                    />
                                    <Animatable.Text 
                                    animation={"rubberBand"}
                                    duration={2000}
                                    iterationCount={2}
                                    style={styles.floatingText}
                                    >                                       
                                    ¡Felicidades Lograste !
                                    </Animatable.Text>
                                </BlurView>
                            </TouchableOpacity>
                        </View>
                    )}
                </View>
                <BlurView intensity={200} style={styles.blurPuntaje}>
                    <View>
                        <TouchableOpacity
                            onPress={() => {
                                navigation.navigate(RP.selection.two)
                            }}
                        >
                            <Text style={styles.txtpuntaje}>PUNTAJE</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.viewScore}>
                        <Text style={{ fontSize: 40 }}>0</Text>
                    </View>
                    <View style={{ flexDirection: 'row', marginTop: 20 }}>
                        <View>
                            <Animatable.Image
                                {...animaciones}
                                style={styles.estampillas}
                                source={require('../../../assets/estampillas/estampillaAmarilla.png')}
                            />
                        </View>
                        <View
                            style={{ alignSelf: 'flex-end', flexDirection: 'row' }}
                        >
                            <Text style={styles.txtPuntajeInterno}> x </Text>
                            <Text style={styles.txtPuntajeInterno}>0</Text>
                        </View>
                    </View>
                    <View style={{ flexDirection: 'row' }}>
                        <View>
                            <Animatable.Image
                                {...animaciones}
                                style={styles.estampillas}
                                source={require('../../../assets/estampillas/estampillaAzul.png')}
                            />
                        </View>
                        <View
                            style={{ alignSelf: 'flex-end', flexDirection: 'row' }}
                        >
                            <Text style={styles.txtPuntajeInterno}> x </Text>
                            <Text style={styles.txtPuntajeInterno}>0</Text>
                        </View>
                    </View>
                    <View style={{ flexDirection: 'row' }}>
                        <View>
                            <Animatable.Image
                                {...animaciones}
                                style={styles.estampillas}
                                source={require('../../../assets/estampillas/estampillaMorada.png')}
                            />
                        </View>
                        <View
                            style={{ alignSelf: 'flex-end', flexDirection: 'row' }}
                        >
                            <Text style={styles.txtPuntajeInterno}> x </Text>
                            <Text style={styles.txtPuntajeInterno}>0</Text>
                        </View>
                    </View>
                </BlurView>
            </View>
        </ImageBackground>
    )
}

const styles = StyleSheet.create({
    floatingText: {
        fontSize: 30,
        fontWeight: 'bold',
        color: 'black',
        textAlign: 'center',
        position: 'absolute', // Asegura que el texto se posicione sobre la animación
        top: '40%', // Ajusta según lo necesites
        //left: '50%', // Centra horizontalmente
        //transform: [{ translateX: -100 }], // Ajusta para centrar el texto con un valor de desplazamiento
        zIndex: 10, // Asegura que el texto esté por encima de la animación
        width: '100%',
    },
    textWithIconContainer: {
        flexDirection: 'row', // Alinea el texto y el ícono horizontalmente
        alignItems: 'center', // Alinea el texto y el ícono verticalmente en el centro
        marginTop: 0, // Añade un poco de espacio arriba
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    innerContainer: {
        flex: 0.95,
        width: '92%',
        justifyContent: 'space-between',
        flexDirection: 'row',
        marginBottom: 10,
    },
    activityContainer: {
        //flexDirection: 'row',
        flex: 0.95,
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        borderRadius: 30,
    },
    textData: {
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
        marginRight: 10, // Añade espacio entre el texto y el ícono
    },
    header: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 5,
    },
    soundButton: {
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: -5,
    },
    soundIcon: {
        fontSize: 20, // Asegúrate de que el ícono sea más grande
    },
    errorContainer: {
        position: 'absolute',
        top: 40,
        left: 10,
    },
    levelContainer: {
        position: 'absolute',
        top: 15,
        left: 10,
        marginTop: 20,
    },
    errorText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: 'red',
        marginTop: 20,
    },
    levelText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'green',
    },
    imageContainer: {
        alignItems: 'center',
        marginVertical: 0,
    },
    lottie: { width: 700, height: 700, alignSelf: 'center', marginTop: '10%' },

    image: {
        width: 180,
        height: 180,
    },
    optionsContainer: {
        //flex: 1,
        flexDirection: 'row',
        //justifyContent: 'space-between',
        //alignContent: 'space-between',
        marginTop: 10,
    },
    option: {
        //padding: 5,
        //marginVertical: 10,
        //alignItems: 'center',
        //justifyContent: 'space-between',
        borderWidth: 1,
        borderRadius: 10,
        //backgroundColor: '#FFF',
        marginLeft: 20,
    },
    optionImage: {
        width: 80,
        height: 80,
        resizeMode: 'contain',
    },
    incorrectOption: {
        shadowColor: 'red',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 5,
        borderColor: 'red',
        borderWidth: 2,
    },
    correctOption: {
        shadowColor: 'green',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 5,
        borderColor: 'green',
        borderWidth: 2,
    },
    blurPuntaje: {
        //flex: 0.5,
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
        fontSize: 25,
        fontFamily: 'Ocean',
        color: '#06AED5',
        margin: 20,
    },
    instructions1: {
        fontSize: 28,
        fontFamily: 'Akaju',
        color: '#00bfff',
        textAlign: 'left',
        textShadowColor: 'rgba(0, 0, 0, 0.2)',
        textShadowOffset: { width: 1, height: 2 },
        textShadowRadius: 10,
    },
})

export default Act1S
