import React, { useState, useEffect } from 'react'
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    Alert,
    StyleSheet,
    ImageBackground,
} from 'react-native'
import * as Speech from 'expo-speech'
import * as ScreenOrientation from 'expo-screen-orientation'
import { BlurView } from 'expo-blur'
import LottieView from 'lottie-react-native'

const bear = require('../../../../assets/Actimg/bear.png')
const sueter = require('../../../../assets/Actimg/sueter.png')
const lapiz = require('../../../../assets/Actimg/lapiz.png')
const bus = require('../../../../assets/Actimg/vehiculo4.png')
const pelota = require('../../../../assets/Actimg/juguetes_obj2.png')
const cow = require('../../../../assets/Actimg/vaca.png')
const manguera = require('../../../../assets/Actimg/hose.png')
const telefono = require('../../../../assets/Actimg/phone.png')
const buso = require('../../../../assets/Actimg/papa_obj1.png')
const sofa = require('../../../../assets/Actimg/Act1-Silla.png')
const fresas = require('../../../../assets/Actimg/Act2-Fresa.png')
const casa = require('../../../../assets/Actimg/lugar1.png')
const purina = require('../../../../assets/Actimg/purina.png')
const auto = require('../../../../assets/Actimg/vehiculo3.png')
//NIVELES
const dog = require('../../../../assets/Actimg//doghungry.png')
const girlcold = require('../../../../assets/Actimg//girlcold.png')
const kid = require('../../../../assets/Actimg//kid.png')
const familia = require('../../../../assets/Actimg//familia.png')
const fondo = require('../../../../assets/Actfondos/wallpaper3.png')

// Bloqueo de orientación a horizontal
const bloquearOrientacionHorizontal = async () => {
    await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE)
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
    useEffect(() => {
        navigation.setOptions({
            headerShown: false,
        })
        bloquearOrientacionHorizontal()
        iniciarActividad()
        return () => {
            ScreenOrientation.unlockAsync() // Desbloquear orientación al salir
        }
    }, [])

    const [level, setLevel] = useState(1)
    const [errors, setErrors] = useState(0)
    const [incorrectSelection, setIncorrectSelection] = useState(null)
    const [correctSelection, setCorrectSelection] = useState(null)
    const [showCelebration, setShowCelebration] = useState(false)

    const textData = {
        1: [{ text: 'La niña tiene frio', image: girlcold }],
        2: [{ text: 'El perrito tiene hambre', image: dog }],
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
                Alert.alert('Intenta denuevo!', 'Vuelve al nivel anterior.')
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

    return (
        <ImageBackground source={fondo} style={styles.container}>
            <View style={styles.innerContainer}>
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
                                correctSelection === index && styles.correctOption,
                            ]}
                            onPress={() => handleSelection(option.correct, index)}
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
                            onPress={() => navigation.navigate('Fases')}
                        >
                            <BlurView
                                intensity={100}
                                style={StyleSheet.absoluteFill}
                            >
                                <LottieView
                                    source={require('../../../../src/component/Celebration.json')}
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
            </View>
        </ImageBackground>
    )
}

//aca
const styles = StyleSheet.create({
    floatingText: {
        fontSize: 30,
        fontWeight: 'bold',
        color: 'black',
        textAlign: 'center',
        position: 'absolute', // Asegura que el texto se posicione sobre la animación
        top: '40%', // Ajusta según lo necesites
        left: '50%', // Centra horizontalmente
        transform: [{ translateX: -150 }], // Ajusta para centrar el texto con un valor de desplazamiento
        zIndex: 10, // Asegura que el texto esté por encima de la animación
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
        flex: 0.9,
        width: '90%',
        backgroundColor: 'rgba(255, 255, 255, 0.6)',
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
    },
    errorText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: 'red',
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
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        marginTop: 10,
    },
    option: {
        padding: 5,
        marginVertical: 10,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderRadius: 5,
        backgroundColor: '#FFF',
    },
    optionImage: {
        width: 50,
        height: 50,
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
})

export default Act1S
