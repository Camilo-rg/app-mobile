import { useState, useEffect } from 'react'
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    StyleSheet,
    Modal,
    ImageBackground,
    StatusBar,
} from 'react-native'
import * as Speech from 'expo-speech'
import { Audio } from 'expo-av'
import * as Animatable from 'react-native-animatable'
import { BlurView } from 'expo-blur'
import LottieView from 'lottie-react-native'
import * as ScreenOrientation from 'expo-screen-orientation'
import { RP } from '../../../utils/constants/routes.constants'

const celebracion = require("../../../components/Celebration.json");

const allAnimals = [
    {
        name: 'Perro',
        sound: require('../../../assets/sounds/perro.mp3'),
        characteristics: ['Ladra', 'Tiene collar'],
        image: require('../../../assets/ActImg/perro.png'),
    },
    {
        name: 'Cerdo',
        sound: require('../../../assets/sounds/cerdo.mp3'),
        characteristics: ['Es rosado', 'Come mucho'],
        image: require('../../../assets/ActImg/cerdo.jpg'),
    },
    {
        name: 'Vaca',
        sound: require('../../../assets/sounds/vaca.mp3'),
        characteristics: ['Da leche', 'Tiene Manchitas de color negro'],
        image: require('../../../assets/ActImg/vaca.png'),
    },
    {
        name: 'Gallo',
        sound: require('../../../assets/sounds/gallo.mp3'),
        characteristics: ['Canta al amanecer', 'Tiene cresta'],
        image: require('../../../assets/ActImg/gallo.png'),
    },
    {
        name: 'Oveja',
        sound: require('../../../assets/sounds/oveja.mp3'),
        characteristics: ['Tiene lana'],
        image: require('../../../assets/ActImg/oveja.png'),
    },
    {
        name: 'Pato',
        sound: require('../../../assets/sounds/pato.mp3'),
        characteristics: ['Le gusta nadar'],
        image: require('../../../assets/ActImg/pato.png'),
    },
    {
        name: 'Caballo',
        sound: require('../../../assets/sounds/caballo.mp3'),
        characteristics: ['Tiene melena'],
        image: require('../../../assets/ActImg/caballo.png'),
    },
    {
        name: 'Gato',
        sound: require('../../../assets/sounds/gato.mp3'),
        characteristics: ['Caza ratones'],
        image: require('../../../assets/ActImg/gato.png'),
    },
    {
        name: 'Burro',
        sound: require('../../../assets/sounds/burro.mp3'),
        characteristics: ['Su pelaje es de color gris'],
        image: require('../../../assets/ActImg/burro.png'),
    },
    {
        name: 'Pavo',
        sound: require('../../../assets/sounds/pavo.mp3'),
        characteristics: ['Tiene plumas de color negro y café'],
        image: require('../../../assets/ActImg/pavo.png'),
    },
    {
        name: 'Paloma',
        sound: require('../../../assets/sounds/paloma.mp3'),
        characteristics: ['Puede volar'],
        image: require('../../../assets/ActImg/paloma.png'),
    },
    {
        name: 'Gallina',
        sound: require('../../../assets/sounds/gallina.mp3'),
        characteristics: ['Pone huevos'],
        image: require('../../../assets/ActImg/gallina.png'),
    },
]

const Act1D = ({ navigation }) => {
    const [level, setLevel] = useState(1)
    const [animalCorrect, setAnimalCorrect] = useState(0)
    const [animalCorrectArr, setAnimalCorrectArr] = useState([])
    const [errorCount, setErrorCount] = useState(0)
    const [currentAnimals, setCurrentAnimals] = useState([])
    const [remainingSounds, setRemainingSounds] = useState([])
    const [currentAnimal, setCurrentAnimal] = useState(null)
    const [isAnimalSelectionAllowed, setIsAnimalSelectionAllowed] = useState(false)
    const [isPlaying, setIsPlaying] = useState(false)
    const [shuffledAnimalsForSounds, setShuffledAnimalsForSounds] = useState([])
    const [modalState, setModalState] = useState(false)
    const [modalVisible, setModalVisible] = useState(false)
    const [arrowModal, setArrowModal] = useState(false)

    useEffect(() => {
        navigation.setOptions({
            headerShown: false,
        })
        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE)

        loadLevelAnimals()

        return () => {
            ScreenOrientation.unlockAsync()
        }
    }, [level])

    useEffect(() => {
        setModalVisible(true)

        setTimeout(() => {
            speak(
                'Vamos a jugar a La granja y sus Animales!. Presiona los audios que se encuentran en la bolsa 1 por 1 y selecciona a qué animal pertenece la característica'
            )
        }, 1500)
    }, [])

    // Función para cargar algo randmon
    const random = arr => arr[Math.floor(Math.random() * arr.length)]

    // SECCIN DE LOGICA Y FUNCIONALIDAD PRINCIPAL
    const loadLevelAnimals = () => {
        const numAnimals = level * 2
        const selectedAnimals = allAnimals
            .sort(() => 0.5 - Math.random())
            .slice(0, numAnimals)
        setCurrentAnimals(selectedAnimals)

        // Crear una copia de `selectedAnimals` y mezclarla para los botones de sonido
        const shuffledForSounds = [...selectedAnimals].sort(
            () => 0.5 - Math.random()
        )
        setShuffledAnimalsForSounds(shuffledForSounds)

        // Configurar los nombres de los sonidos restantes usando solo los nombres en `selectedAnimals`
        setRemainingSounds(selectedAnimals.map(animal => animal.name))

        setCurrentAnimal(null)
        setErrorCount(0)
        setIsAnimalSelectionAllowed(false)
    }

    // Función para el comando de voz en español
    const speak = async text => {
        return new Promise(resolve => {
            Speech.speak(text, { language: 'es', onDone: resolve })
        })
    }

    const playSound = async animal => {
        const actionType = Math.floor(Math.random() * 3)
        let playbackObject

        // Desactivar selección mientras se reproduce el sonido
        setIsPlaying(true)

        if (actionType === 0) {
            playbackObject = await Audio.Sound.createAsync(animal.sound)
            await playbackObject.sound.playAsync()

            // Habilita seccion de animales al terminar el sonido
            playbackObject.sound.setOnPlaybackStatusUpdate(status => {
                if (status.didJustFinish) {
                    setIsAnimalSelectionAllowed(true)
                    setIsPlaying(false)
                }
            })
        } else if (actionType === 1) {
            const characteristic =
                animal.characteristics[
                    Math.floor(Math.random() * animal.characteristics.length)
                ]
            await speak(characteristic)
            setIsAnimalSelectionAllowed(true)
            setIsPlaying(false)
        } else {
            await speak(animal.name)
            setIsAnimalSelectionAllowed(true)
            setIsPlaying(false)
        }

        // Configurar el sonido actual
        setCurrentAnimal(animal)
    }

    const handleAnimalSelection = selectedAnimal => {
        if (selectedAnimal.name === currentAnimal.name) {
            speak(random(['Correcto!', 'Excelente!', 'Muy Bien!']))

            // Ver cuantos animales va seleccionando bien
            if (animalCorrectArr.includes(currentAnimal.name) == false) {
                setAnimalCorrect(animalCorrect + 1)
                setAnimalCorrectArr(prevArr => [...prevArr, currentAnimal.name])
            }

            setRemainingSounds(
                remainingSounds.filter(name => name !== selectedAnimal.name)
            )

            // Deshabilitar selección de animales hasta que se reproduzca un nuevo sonido
            setIsAnimalSelectionAllowed(false)

            // Avanzar al siguiente nivel si todos los sonidos han sido seleccionados
            if (remainingSounds.length === 1) {
                nextLevel()
            }
        } else {
            speak('Inténtalo de nuevo!')
            setErrorCount(errorCount + 1)
            if (errorCount >= 24) {
                if (level === 1) {
                    loadLevelAnimals()
                } else {
                    setLevel(level - 1)
                    setErrorCount(0)
                }
            }
        }
    }

    const nextLevel = () => {
        setLevel(level + 1)
        if (level >= 6) {
            setModalState(true)
            setLevel(1)
        } else {
            setLevel(level + 1)
        }
        setErrorCount(0)
        loadLevelAnimals() // Cargar nuevos animales para el siguiente nivel
    }

    // Agrupar animales en filas y columnas
    const getGrid = (items, itemsPerRow) => {
        const rows = []
        for (let i = 0; i < items.length; i += itemsPerRow) {
            rows.push(items.slice(i, i + itemsPerRow))
        }
        return rows
    }

    // Función para mostrar/ocultar flechas del modal
    const arrowPress = () => {
        setArrowModal(true)
        playSound(allAnimals.find(animal => animal.name === 'Perro'))
    }

    // Función para continuar con el juego
    const startGame = (value = null) => {
        if (arrowModal || value) {
            Speech.stop()

            speak('Excelente!... Vamos a jugar!')

            setModalVisible(false)
        }
    }

    const animaciones = {
        animation: 'rotate',
        duration: 3000,
        easing: 'linear',
        iterationCount: 'infinite',
    }
    //region PANTALLA
    return (
        <ImageBackground
            source={require('../../../assets/Actfondos/wallpaper4.png')}
            style={styles.container}
        >
            <View
                style={{
                    marginLeft: 40,
                    alignSelf: 'flex-start',
                    marginBottom: -20,
                }}
            >
                <Text style={styles.instructions1}>
                    Actividad 1: La Granja y sus Animales
                </Text>
            </View>
            <View style={styles.innerContainer}>
                <View style={styles.contenedorActividad}>
                    <StatusBar hidden={true} />
                    <Image
                        source={require('../../../assets/fondo.png')}
                        style={styles.backgroundImage}
                    />
                    <Modal
                        animationType='slide'
                        transparent={true}
                        visible={modalVisible}
                        statusBarTranslucent={true}
                    >
                        <View style={styles.modalContainer}>
                            <Animatable.View
                                animation='fadeInUp'
                                style={styles.modalContentAnimal}
                            >
                                <Animatable.Text
                                    style={styles.titleStyle}
                                    animation='fadeInDown'
                                    duration={1000}
                                >
                                    La Granja y sus Animales
                                </Animatable.Text>

                                <Animatable.View
                                    style={styles.borderStyle}
                                    animation='bounceIn'
                                    duration={1000}
                                />

                                <Animatable.Text
                                    style={styles.messageStyle}
                                    animation='fadeInUp'
                                    duration={1000}
                                >
                                    Presiona los audios que se encuentran en la bolsa
                                    1 por 1 y selecciona a qué animal pertenece la
                                    característica.
                                </Animatable.Text>

                                <ImageBackground
                                    source={require('../../../assets/fondoModal.png')}
                                    style={styles.background}
                                >
                                    <View style={styles.animalModalImg}>
                                        <View>
                                            {arrowModal && (
                                                <Animatable.View
                                                    iterationCount='infinite'
                                                    direction='alternate'
                                                    animation={{
                                                        0: { translateY: 0 },
                                                        0.5: { translateY: -30 },
                                                        1: { translateY: 0 },
                                                    }}
                                                >
                                                    <Image
                                                        source={require('../../../assets/flecha.png')}
                                                        style={[
                                                            styles.soundImageModal,
                                                            {
                                                                transform: [
                                                                    { scaleX: -1 },
                                                                ],
                                                            },
                                                            { marginLeft: 30 },
                                                        ]}
                                                    />
                                                </Animatable.View>
                                            )}
                                            <TouchableOpacity
                                                onPress={() => startGame()}
                                            >
                                                <Image
                                                    source={require('../../../assets/ActImg/perro.png')}
                                                    style={{ width: 90, height: 90 }}
                                                />
                                            </TouchableOpacity>
                                        </View>

                                        <View>
                                            {!arrowModal && (
                                                <Animatable.View
                                                    iterationCount='infinite'
                                                    direction='alternate'
                                                    animation={{
                                                        0: { translateY: 0 },
                                                        0.5: { translateY: -30 },
                                                        1: { translateY: 0 },
                                                    }}
                                                >
                                                    <Image
                                                        source={require('../../../assets/flecha.png')}
                                                        style={
                                                            styles.soundImageModal
                                                        }
                                                    />
                                                </Animatable.View>
                                            )}

                                            <TouchableOpacity
                                                style={styles.containerBocinaModal}
                                                onPress={() => arrowPress()}
                                            >
                                                <Image
                                                    source={require('../../../assets/bocina.png')}
                                                    style={styles.soundImageModal}
                                                />
                                            </TouchableOpacity>
                                        </View>
                                    </View>
                                </ImageBackground>

                                <TouchableOpacity
                                    style={styles.closeButton}
                                    onPress={() => startGame(true)}
                                >
                                    <Text style={styles.closeButtonText}>
                                        Iniciar
                                    </Text>
                                </TouchableOpacity>
                            </Animatable.View>
                        </View>
                    </Modal>
                    <View style={styles.overlay}>
                        {/* <View style={styles.childOverlay}>
                            <Image
                                source={
                                    animalCorrect <= 4 || level <= 2
                                        ? require('../../../assets/estampillas/estampillaAmarilla.png')
                                        : animalCorrect <= 8 || level <= 4
                                        ? require('../../../assets/estampillas/estampillaAzul.png')
                                        : require('../../../assets/estampillas/estampillaMorada.png')
                                }
                                style={{ width: 70, height: 70 }}
                            />
                            {/* <Text>anm: {animalCorrect}</Text> */}
                            {/* <Text>lev: {level}</Text> */}
                            {/* <Text>Errores: {errorCount}</Text> 
                        </View> */}
                    </View>

                    <View style={styles.animalGrid}>
                        {getGrid(currentAnimals, 4).map((row, rowIndex) => (
                            <View key={rowIndex} style={styles.animalRow}>
                                {row.map((animal, index) => (
                                    <View
                                        key={animal.name}
                                        style={styles.animalContainer}
                                    >
                                        <TouchableOpacity
                                            onPress={() =>
                                                handleAnimalSelection(animal)
                                            }
                                            disabled={
                                                isPlaying ||
                                                !isAnimalSelectionAllowed
                                            }
                                            style={
                                                !remainingSounds.includes(
                                                    animal.name
                                                ) && {
                                                    opacity: 0,
                                                }
                                            }
                                        >
                                            <Image
                                                source={animal.image}
                                                style={styles.animalImage}
                                            />
                                        </TouchableOpacity>
                                    </View>
                                ))}
                            </View>
                        ))}
                    </View>

                    <View style={styles.soundButtons}>
                        {getGrid(shuffledAnimalsForSounds, 3).map(
                            (row, rowIndex) => (
                                <View key={rowIndex} style={styles.animalRow}>
                                    {row.map(animal => (
                                        <TouchableOpacity
                                            key={animal.name}
                                            onPress={() => playSound(animal)}
                                            disabled={
                                                isPlaying ||
                                                !remainingSounds.includes(
                                                    animal.name
                                                )
                                            }
                                            style={[
                                                styles.soundIcon,
                                                !remainingSounds.includes(
                                                    animal.name
                                                ) && {
                                                    opacity: 0,
                                                },
                                            ]}
                                        >
                                            <Image
                                                source={require('../../../assets/bocina.png')}
                                                style={{ width: 15, height: 15 }}
                                            />
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            )
                        )}
                    </View>

                    <Modal
                        animationType='slide'
                        transparent={true}
                        visible={modalState}
                        statusBarTranslucent={true}
                    >
                        <View style={styles.modalContainer}>
                            <View style={styles.modalContent}>
                        <LottieView
                            source={celebracion}
                            autoPlay
                            loop
                            style={styles.lottieAnimation}
                        />
                                <Text style={styles.modalTitle}>¡Felicidades!</Text>
                                <Text style={styles.modalMessage}>
                                    Has completado el nivel con éxito.
                                </Text>
                                <TouchableOpacity
                                    style={styles.closeButton}
                                    onPress={() => {
                                        setModalState(false)
                                        navigation.navigate(RP.actividad2D)
                                    }}
                                >
                                    <Text style={styles.closeButtonText}>
                                        Aceptar
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </Modal>
                </View>
                <BlurView intensity={160} style={styles.blurPuntaje}>
                <TouchableOpacity onPress={() => {
                                navigation.navigate(RP.actividad2D)
                            }}> 
                
                    <View>
                        <Text style={[styles.txtpuntaje]}>PUNTAJE</Text>
                    </View>
                    </TouchableOpacity>
                    <View style={styles.viewScore}>
                        <Text style={{ fontSize: 40 }}>0</Text>
                    </View>
                    <View style={{ flexDirection: 'row' }}>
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
    // Estilos modal de inicio
    modalContentAnimal: {
        width: '80%',
        height: '90%',
        padding: 20,
        backgroundColor: 'white',
        borderRadius: 10,
        alignItems: 'center',
        elevation: 5,
    },

    background: {
        flex: 1,
        marginBottom: 20,
    },

    animalModalImg: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        paddingHorizontal: 70,
    },

    soundImageModal: {
        width: 25,
        height: 25,
    },

    containerBocinaModal: {
        padding: 10,
        backgroundColor: 'white',
        borderRadius: 100,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.5,
        elevation: 5,
    },

    // estilos para el content
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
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
        //backgroundColor: 'rgba(255, 255, 255, 0.85)',
        borderRadius: 30,
        alignContent: 'space-between',
        //borderWidth: 1,
    },
    blurPuntaje: {
        flex: 0.2,
        overflow: 'hidden',
        borderRadius: 30,
        alignItems: 'center',
        margin: 15,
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
        fontSize: 22,
        fontFamily: 'Ocean',
        color: '#06AED5',
        margin: 20,
    },
    backgroundImage: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        resizeMode: 'contain',
        borderRadius: 30,
    },
    instructions1: {
        fontSize: 30,
        fontFamily: 'Akaju',
        color: '#00bfff',
        textAlign: 'left',
        textShadowColor: 'rgba(0, 0, 0, 0.2)',
        textShadowOffset: { width: 1, height: 2 },
        textShadowRadius: 10,
    },
    // Estampillas
    overlay: {
        // width: 200,
        // backgroundColor: 'red',
        position: 'absolute',
        top: 15,
        right: 0,
        padding: 10,
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'flex-end',
    },
    childOverlay: {
        // width: ,
        padding: 5,
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 100,
    },

    // Estilos de los animales
    animalGrid: {
        flex: 0.72,
        marginTop: 70,
        marginBottom: 20,
        marginLeft: 10,
        flexDirection: 'column',
        flexWrap: 'wrap',
        justifyContent: 'flex-start',
        //borderWidth: 1,
    },
    animalRow: {
        flexDirection: 'row',
        justifyContent: 'flex-between',
        marginVertical: 5,
        //borderWidth: 1,
    },
    animalContainer: {
        width: '19%',
        alignItems: 'center',
        marginHorizontal: '1%',
        flexWrap: 'wrap',
        //borderWidth: 1,
    },
    animalImage: {
        width: 70,
        height: 70,
        resizeMode: 'contain',
    },

    // Estilos para bocinas
    soundButtons: {
        position: 'absolute',
        flexDirection: 'column',
        flexWrap: 'wrap',
        right: 20,
        gap: 5,
        bottom: 30,
    },
    soundIcon: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#D3D3D3',
        width: 38,
        height: 38,
        marginStart: 15,
        padding: 8,
        borderRadius: 100,
    },

    // Estilos para modal FINAL
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContent: {
        width: '50%',
        padding: 20,
        backgroundColor: 'white',
        borderRadius: 10,
        alignItems: 'center',
        elevation: 5,
        position: 'relative',
    },
    modalTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
        zIndex: 1,
    },
    modalMessage: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 20,
        zIndex: 1,
    },
    closeButton: {
        padding: 10,
        backgroundColor: '#4CAF50',
        borderRadius: 5,
        zIndex: 1,
    },
    closeButtonText: {
        color: 'white',
        fontSize: 16,
    },

    titleStyle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#4a90e2',
        textAlign: 'center',
        marginBottom: 10,
        textShadowOffset: { width: 0.5, height: 0.8 },
        textShadowRadius: 1,
    },
    borderStyle: {
        width: '60%',
        height: 2,
        backgroundColor: '#4a90e2',
        borderRadius: 2,
        // marginBottom: 20,
    },
    messageStyle: {
        fontSize: 16,
        color: '#333',
        textAlign: 'center',
        lineHeight: 24,
        marginHorizontal: 10,
        paddingVertical: 10,
    },
    lottieAnimation: {
        width: 500,
        height: 500,
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform:[
            {translateX: -250},
            {translateY: -250},
        ],
        zIndex: 0,
    },
})

export default Act1D
