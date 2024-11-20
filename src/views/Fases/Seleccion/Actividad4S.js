import React, { useEffect, useState } from 'react'
import { View, Text, TouchableOpacity, Image, Alert, StyleSheet } from 'react-native'
import * as ScreenOrientation from 'expo-screen-orientation'
import * as Speech from 'expo-speech'
import { Ionicons } from '@expo/vector-icons'
import { BlurView } from 'expo-blur'
import * as Animatable from 'react-native-animatable'
import LottieView from 'lottie-react-native'
import congratulationAnimation from '../../../../src/component/Celebration.json'

/* export default function App() {
    return (
        <View style={styles.container}>
            <FamilyActivity />
        </View>
    )
} */

const Act4S = ({ navigation }) => {
    const [selectedEnunciado, setSelectedEnunciado] = useState(null)
    const [correctSelections, setCorrectSelections] = useState({})
    const [errorCount, setErrorCount] = useState(0)
    const [incorrectMember, setIncorrectMember] = useState(null)
    const [showCongratulations, setShowCongratulations] = useState(false)

    useEffect(() => {
        navigation.setOptions({
            headerShown: false,
        })
        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE)
        Speech.speak(
            'Te presento a la familia de Juanita. Escucha los comandos y selecciona lo que se te pide.',
            {
                language: 'es-ES',
                voice: 'es-es-x-ana#female_2-local',
                rate: 1.5,
                pitch: 1,
                volume: 1,
            }
        )

        return () => {
            ScreenOrientation.unlockAsync()
        }
    }, [])

    const enunciados = [
        { id: 'padre', text: 'Selecciona al Papá' },
        { id: 'madre', text: 'Selecciona a la Mamá' },
        { id: 'bebeJuan', text: 'Selecciona al Bebé Juan' },
        { id: 'primoSergio', text: 'Selecciona al Primo Sergio' },
        { id: 'juanita', text: 'Selecciona a Juanita' },
    ]

    const familyMembers = [
        {
            id: 'padre',
            name: 'Papá',
            style: {
                position: 'absolute',
                left: 100,
                top: -5,
                width: 50,
                height: 30,
            },
        },
        {
            id: 'madre',
            name: 'Mamá',
            style: {
                position: 'absolute',
                left: 25,
                top: 20,
                width: 50,
                height: 30,
            },
        },
        {
            id: 'abueloJuan',
            name: 'Abuelo Juan',
            style: {
                position: 'absolute',
                left: 150,
                top: 10,
                width: 50,
                height: 30,
            },
        },
        {
            id: 'tiaAura',
            name: 'Tía Aura',
            style: {
                position: 'absolute',
                left: 220,
                top: 10,
                width: 50,
                height: 30,
            },
        },
        {
            id: 'tioAlex',
            name: 'Tio Alex',
            style: {
                position: 'absolute',
                left: 275,
                top: 0,
                width: 50,
                height: 30,
            },
        },
        {
            id: 'hermano',
            name: 'Hermano',
            style: {
                position: 'absolute',
                left: 30,
                top: 200,
                width: 50,
                height: 30,
            },
        },
        {
            id: 'bebeJuan',
            name: 'Bebe Juan',
            style: {
                position: 'absolute',
                left: 280,
                top: 120,
                width: 50,
                height: 30,
            },
        },
        {
            id: 'juanita',
            name: 'Juanita',
            style: {
                position: 'absolute',
                left: 90,
                top: 240,
                width: 50,
                height: 30,
            },
        },
        {
            id: 'abuelaSara',
            name: 'Abuela Sara',
            style: {
                position: 'absolute',
                left: 185,
                top: 180,
                width: 50,
                height: 30,
            },
        },
        {
            id: 'primaCecilia',
            name: 'Prima Cecilia',
            style: {
                position: 'absolute',
                left: 245,
                top: 230,
                width: 50,
                height: 30,
            },
        },
        {
            id: 'primoSergio',
            name: 'Primo Sergio',
            style: {
                position: 'absolute',
                left: 340,
                top: 150,
                width: 50,
                height: 30,
            },
        },
    ]

    const handleSpeakCommand = enunciado => {
        setSelectedEnunciado(enunciado.id)
        Speech.speak(enunciado.text, {
            language: 'es-ES',
            voice: 'es-es-x-ana#female_2-local',
            rate: 1.5,
            pitch: 1,
            volume: 1,
        })
    }

    const handleSelectMember = member => {
        if (selectedEnunciado === member.id) {
            setCorrectSelections(prev => ({ ...prev, [member.id]: true }))
            setSelectedEnunciado(null)
            setErrorCount(0) // Reset error count on correct selection
            setIncorrectMember(null) // Clear incorrect selection style

            if (Object.keys(correctSelections).length + 1 === enunciados.length) {
                setShowCongratulations(true)
            }
        } else {
            setErrorCount(prev => {
                const newErrorCount = prev + 1
                if (newErrorCount >= 10) {
                    Alert.alert(
                        'Nivel Reiniciado',
                        'Has alcanzado el límite de errores.'
                    )
                    setCorrectSelections({})
                    setErrorCount(0)
                    setSelectedEnunciado(null)
                }
                return newErrorCount
            })
            setIncorrectMember(member.id)
        }
    }

    return (
        <View style={styles.container}>
            <View style={styles.activityContainer}>
                <View style={styles.familyContainer}>
                    <Image
                        source={require('../../../../assets/Actimg/family.png')}
                        style={styles.familyImage}
                    />

                    {familyMembers.map(member => (
                        <TouchableOpacity
                            key={member.id}
                            style={[
                                styles.familyMemberOverlay,
                                member.style,
                                correctSelections[member.id]
                                    ? styles.correctSelection
                                    : null,
                                incorrectMember === member.id
                                    ? styles.incorrectSelection
                                    : null,
                            ]}
                            onPress={() => handleSelectMember(member)}
                        >
                            <Text style={styles.memberLabel}>{member.name}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <View style={styles.enunciadosContainer}>
                    <Text style={styles.title}>
                        Actividad 4: La familia de Juanita
                    </Text>

                    {enunciados.map(enunciado => (
                        <View key={enunciado.id} style={styles.enunciadoRow}>
                            <TouchableOpacity
                                style={[
                                    styles.enunciadoButton,
                                    selectedEnunciado === enunciado.id
                                        ? styles.selectedEnunciado
                                        : null,
                                    correctSelections[enunciado.id]
                                        ? styles.correctSelection
                                        : null,
                                ]}
                                onPress={() => handleSpeakCommand(enunciado)}
                            >
                                <Text style={styles.enunciadoText}>
                                    {enunciado.text}
                                </Text>
                            </TouchableOpacity>
                            {/* Bocina */}
                            <TouchableOpacity
                                onPress={() =>
                                    Speech.speak(enunciado.text, {
                                        language: 'es-ES',
                                        voice: 'es-es-x-ana#female_2-local',
                                        rate: 1.5,
                                        pitch: 1,
                                        volume: 1,
                                    })
                                }
                            >
                                <Ionicons
                                    name='volume-high-outline'
                                    size={24}
                                    color='#37A7D3'
                                    style={styles.bocinaIcon}
                                />
                            </TouchableOpacity>
                        </View>
                    ))}
                </View>

                {/* Error Counter Display */}
                <View style={styles.errorCounter}>
                    <Text style={styles.errorText}>Errores: {errorCount} / 10</Text>
                </View>

                {showCongratulations && (
                    <BlurView intensity={100} style={StyleSheet.absoluteFill}>
                        <TouchableOpacity
                            style={StyleSheet.absoluteFill}
                            onPress={() => navigation.navigate('Fases')}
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
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    activityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    familyContainer: {
        width: 400,
        height: 300,
        marginRight: 20,
        position: 'relative',
    },
    familyImage: {
        width: '100%',
        height: '100%',
    },
    familyMemberOverlay: {
        position: 'absolute',
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        padding: 4,
        borderRadius: 4,
        alignItems: 'center',
        borderColor: '#000', // Color del borde negro
        borderWidth: 1, // Grosor del borde
    },
    correctSelection: {
        backgroundColor: '#8BC34A',
    },
    incorrectSelection: {
        backgroundColor: '#FF5252',
    },
    memberLabel: {
        fontSize: 8,
        color: '#333',
        fontWeight: 'bold',
        textAlign: 'center',
    },
    enunciadosContainer: {
        width: 250,
        alignItems: 'flex-start',
    },
    enunciadoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 5,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#37A7D3',
        marginBottom: 20,
    },
    enunciadoButton: {
        padding: 10,
        backgroundColor: '#DDD',
        borderRadius: 10,
        alignItems: 'center',
        flex: 1,
    },
    selectedEnunciado: {
        borderWidth: 2,
        borderColor: '#000',
    },
    enunciadoText: {
        fontSize: 14,
    },
    bocinaIcon: {
        marginLeft: 10,
    },
    errorCounter: {
        position: 'absolute',
        bottom: 0,
        left: 20,
    },
    errorText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FF5252',
    },
    congratulationsContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 200,
        justifyContent: 'center',
        alignItems: 'center',
    },
    lottieAnimation: {
        width: 300,
        height: 200,
        // Añade un margen inferior para separar la animación del texto
    },
    congratulationsText: {
        fontSize: 28, // Aumenta el tamaño de la fuente si deseas que sea más visible
        color: '#000000',
        marginTop: 10,
        textAlign: 'center',
        fontWeight: 'bold',
    },
})

export default Act4S
