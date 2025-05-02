import React, { useState, useEffect, useRef } from 'react'
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    StyleSheet,
    Modal,
    ImageBackground,
    StatusBar,
    Button,
} from 'react-native'
import * as Speech from 'expo-speech'
import { Audio } from 'expo-av'
import * as Animatable from 'react-native-animatable'
import * as ScreenOrientation from 'expo-screen-orientation'
import LottieView from 'lottie-react-native'
import { RP } from '../../../utils/constants/routes.constants'

const celebracion = require("../../../components/Celebration.json");
const arrayMainObject = [
    {
        name: 'guitarra',
        item: ['Con cuerdas', 'Sonido Musical', 'Instrumento', 'De Madera'],
        image: require('../../../assets/ActImg/guitarra.png'),
    },
    {
        name: 'libro',
        item: [
            'Con hojas',
            'Para Leer',
            'Tiene Dibujos',
            'Tiene Letras',
            'Abre y Cierra',
        ],
        image: require('../../../assets/ActImg/libro.png'),
    },
    {
        name: 'roca',
        item: ['Es Dura', 'Pesada', 'Es Maciza', 'Grande'],
        image: require('../../../assets/ActImg/roca.png'),
    },
    {
        name: 'carro',
        item: ['Con Ruedas', 'Es Rápido', 'Tiene Puertas', 'Con Luces', 'Con Motor'],
        image: require('../../../assets/ActImg/carro.png'),
    },
    {
        name: 'oso',
        item: [
            'Con Pelaje',
            'Con Garras',
            'Come Miel',
            'Es fuerte',
            'Animal Salvaje',
        ],
        image: require('../../../assets/ActImg/oso.png'),
    },
]

const Act2D = ({ navigation }) => {
    // Constante de cantidad de errores permitidos
    const errors = 3

    const [pointCorrect, setPointCorrect] = useState(1)
    const [pointIncorrect, setPointIncorrect] = useState(0)

    const [objectActual, setObjectActual] = useState([])
    const [usedObjects, setUsedObjects] = useState([])
    const [optionsArray, setOptionsArray] = useState([])

    const [modalState, setModalState] = useState(false)

    const [modalVisible, setModalVisible] = useState(false)
    const [arrowModal, setArrowModal] = useState(false)

    const [coloredViews, setColoredViews] = useState([])
    const [correctSelections, setCorrectSelections] = useState([])

    useEffect(() => {
        navigation.setOptions({
            headerShown: false,
        })
        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE)
        setModalVisible(true)
        setTimeout(() => {
            speak(
                'Selecciona las cualidades y características pertenecientes al objeto para que este se termine de formar.'
            )
        }, 1500)
        chooseItems()
    }, [])

    useEffect(() => {
        if (objectActual.length) {
            chooseItems()
        }
    }, [usedObjects])

    // Función para el comando de voz en español
    const speak = async text => {
        return new Promise(resolve => {
            Speech.speak(text, { language: 'es', onDone: resolve })
        })
    }

    // Función para cargar algo randmon
    const randomLoad = arr => arr[Math.floor(Math.random() * arr.length)]

    // Funcion para retornar un numero random
    const randomIndex = arr => {
        Math.floor(Math.random() * arr.length)
    }

    // Función para retornar elemento random. Espera un array y la cantidad de elementos que quiere que retorne
    const random = (arr, length = null) => {
        const shuffled = arr.sort(() => Math.random() - 0.5)
        return shuffled.slice(0, length !== null ? length : arr.length)
    }

    // Funcion para mezclar arreglos y retornar todo en un solo
    const shuffleArrays = (...arrays) => {
        // Combinar todos los arreglos en un solo
        const combinedArray = [].concat(...arrays)

        // Mezclar el arreglo  forma aleatoria
        for (let i = combinedArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1))
            ;[combinedArray[i], combinedArray[j]] = [
                combinedArray[j],
                combinedArray[i],
            ]
        }

        return combinedArray
    }

    // Pintar el Grid para ocultar partes del objeto
    const colorGrid = () => {
        const whiteViewIndices = []
        while (whiteViewIndices.length < 3) {
            const rand = Math.floor(Math.random() * 6)
            if (!whiteViewIndices.includes(rand)) {
                whiteViewIndices.push(rand)
            }
        }
        setColoredViews(whiteViewIndices)
    }

    // Función para poner las 3 caracterisiticas y el objeto
    const chooseItems = () => {
        // Llamar funcion par apintar el grid
        colorGrid()

        // Seleccionar el objeto con el que se va ajugar
        let object
        do {
            object = random(arrayMainObject, 1)
        } while (
            (objectActual.length && objectActual[0].name === object[0].name) || // Evitar el mismo objeto actual
            (usedObjects.includes(object[0].name) &&
                usedObjects.length < arrayMainObject.length) // Evitar repetidos en usedObjects
        )

        if (pointCorrect - 1 === arrayMainObject.length) {
            setUsedObjects([])
            setPointCorrect(1)

            setModalState(true)
            speak('Felicitaciones! Has completado todos los niveles')
        }

        // Seleccionar las 3 caracterisiticas correctasr
        const correctOptions = random(object[0].item, 3)

        // Seleccionar las 3 caracterisiticas incorrectas
        const incorrectItems = chooseIncorrectItems(object[0].name)

        // Array con 3 items correcto y 3 incorrectos
        const finalArray = shuffleArrays(correctOptions, incorrectItems)
        setOptionsArray(finalArray)
        setObjectActual(object)
    }

    // Función para sacar 3 caracterisiticas incorrectas
    const chooseIncorrectItems = nameExclude => {
        // Selecciona de todos los objetos excliyendo el que esta en juego
        const filteredArray = arrayMainObject.filter(
            item => item.name !== nameExclude
        )

        // Hacer un array general de todos los items/caractersticas
        const allItems = filteredArray.flatMap(item => item.item)

        // Selecciona solo 3 aleatorios de esos items
        const itemsIncorrect = random(allItems, 3)
        return itemsIncorrect
    }

    // Función para validar si las respuestas son correctas o neh.
    const handleButton = (value, indexItem) => {
        // Cargar todas las caracteristicas del objeto en juego
        const arrayItems = objectActual[0].item

        // Validar si la caractersitica selecionada esta dentro del objeto en juego
        const result = arrayItems.includes(value)

        if (result) {
            // Actualizar el estado para incluir el índice del botón que fue correcto
            setCorrectSelections(prevSelections => [...prevSelections, indexItem])

            // Elminar un item random de los contenedores coloreados
            const index = randomIndex(coloredViews)
            const newValue = [...coloredViews]
            newValue.splice(index, 1)

            if (newValue.length <= 0) {
                setTimeout(() => {
                    const point = pointCorrect + 1
                    setPointCorrect(point)
                    setPointIncorrect(0)
                    setUsedObjects([...usedObjects, objectActual[0].name])
                    setCorrectSelections([])
                }, 800)
                speak(randomLoad(['Correcto!', 'Excelente!', 'Muy Bien!']))
                setColoredViews(newValue)
            } else {
                setColoredViews(newValue)
            }
        } else if (pointIncorrect < errors - 1) {
            let point = pointIncorrect + 1
            setPointIncorrect(point)
        } else {
            speak('Inténtalo de nuevo.')
            setCorrectSelections([])

            const point = pointCorrect <= 1 ? 1 : pointCorrect - 1
            setPointIncorrect(0)
            setPointCorrect(point)

            const updatedUsedObjects = [...usedObjects]
            updatedUsedObjects.pop()
            setUsedObjects(updatedUsedObjects)
        }
    }

    // Función para continuar con el juego
    const startGame = (value = null) => {
        if (arrowModal || value) {
            Speech.stop()

            speak('Vamos a jugar!')

            setModalVisible(false)
        }
    }
    //region PANTALLA
    return (
        <View style={styles.container}>
            <StatusBar hidden={true} />

            <Image
                source={require('../../../assets/fondo2.png')}
                style={styles.backgroundImage}
            />
            <View
                style={{
                    marginLeft: 40,
                    alignSelf: 'flex-start',
                    marginBottom: -20,
                }}
            >
                <Text style={styles.instructions1}>
                    Actividad 2: Completando Trazos
                </Text>
            </View>

            <Modal
                animationType='slide'
                transparent={true}
                visible={modalVisible}
                statusBarTranslucent={true}
            >
                <View style={styles.modalContainer}>
                    <Animatable.View
                        animation='fadeInUp'
                        style={styles.modalContentMain}
                    >
                        <Animatable.Text
                            style={styles.titleStyle}
                            animation='fadeInDown'
                            duration={1000}
                        >
                            <View
                                style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                }}
                            >
                                <Text style={styles.titleStyle}>
                                    Completando Trazos
                                </Text>
                                <Image
                                    source={require('../../../assets/bocina.png')}
                                    style={{ width: 20, height: 20, marginLeft: 10 }}
                                />
                            </View>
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
                            Selecciona las cualidades y características
                            pertenecientes al objeto para que este se termine de
                            formar.
                        </Animatable.Text>

                        <View style={styles.background}>
                            <View style={styles.mainModalImg}>
                                <View>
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
                                                styles.arrowSize,
                                                { transform: [{ scaleX: -1 }] },
                                                { marginLeft: 30 },
                                            ]}
                                        />
                                    </Animatable.View>
                                </View>
                            </View>
                        </View>

                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={() => startGame(true)}
                        >
                            <Text style={styles.closeButtonText}>Jugar</Text>
                        </TouchableOpacity>
                    </Animatable.View>
                </View>
            </Modal>
            <View style={styles.overlay}>
                <View>
                    <TouchableOpacity
                        onPress={() => {
                            navigation.navigate(RP.actividad3D)
                        }}
                    >
                        <Text style={styles.txtpuntaje}>PUNTAJE</Text>
                    </TouchableOpacity>
                </View>
                <View style={styles.viewScore}>
                    <Text style={{ fontSize: 40 }}>0</Text>
                </View>
                <View style={styles.childOverlay}>
                    <Animatable.Image
                        animation='rotate'
                        iterationCount='infinite'
                        duration={3000}
                        source={require('../../../assets/estampillas/estampillaAmarilla.png')}
                        style={styles.imagePoint}
                    />
                    <Text style={styles.pointStyle}>
                        X {pointCorrect - 1 >= 1 ? 1 : 0}
                    </Text>
                </View>

                <View style={styles.childOverlay}>
                    <Animatable.Image
                        animation='rotate'
                        iterationCount='infinite'
                        duration={3000}
                        source={require('../../../assets/estampillas/estampillaAzul.png')}
                        style={styles.imagePoint}
                    />
                    <Text style={styles.pointStyle}>
                        X{' '}
                        {pointCorrect - 1 >= 2 && pointCorrect - 1 <= 3
                            ? pointCorrect - 1
                            : pointCorrect - 1 > 3
                            ? 3
                            : 0}
                    </Text>
                </View>

                <View style={styles.childOverlay}>
                    <Animatable.Image
                        animation='rotate'
                        iterationCount='infinite'
                        duration={3000}
                        source={require('../../../assets/estampillas/estampillaMorada.png')}
                        style={styles.imagePoint}
                    />
                    <Text style={styles.pointStyle}>
                        X {pointCorrect - 1 >= 4 ? pointCorrect - 1 : 0}
                    </Text>
                </View>
            </View>

            <View style={styles.gridMain}>
                <ImageBackground
                    source={
                        objectActual.length
                            ? objectActual[0].image
                            : require('../../../assets/ActImg/roca.png')
                    }
                    style={styles.imageBackground}
                    resizeMode='contain'
                >
                    <View style={styles.gridButtonsMain}>
                        {[...Array(6)].map((_, index) => (
                            <View
                                key={index}
                                style={[
                                    styles.buttonContainerMain,
                                    {
                                        backgroundColor: coloredViews.includes(index)
                                            ? 'white'
                                            : 'transparent',
                                    },
                                ]}
                            ></View>
                        ))}
                    </View>
                </ImageBackground>
            </View>

            <View style={styles.buttons}>
                <View style={styles.gridButtons}>
                    {optionsArray.map((option, index) => (
                        <TouchableOpacity
                            key={index}
                            style={[
                                styles.buttonContainer,
                                correctSelections.includes(index) && { opacity: 0 },
                            ]}
                            onPress={() => handleButton(option, index)}
                        >
                            <Text style={styles.buttonText}>{option}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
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
                            Has completado los niveles con éxito.
                        </Text>
                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={() => {
                                setModalState(false)
                                navigation.navigate(RP.actividad3D)
                            }}
                        >
                            <Text style={styles.closeButtonText}>Aceptar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    )
}

const styles = StyleSheet.create({
    // Estilos modal de inicio
    modalContentMain: {
        width: '80%',
        height: '70%',
        padding: 20,
        backgroundColor: 'white',
        borderRadius: 10,
        alignItems: 'center',
        elevation: 5,
    },

    background: {
        flex: 1,
    },

    mainModalImg: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
    },

    arrowSize: {
        width: 35,
        height: 35,
    },

    // estilos para el Content main
    container: {
        flex: 1,
    },
    backgroundImage: {
        position: 'absolute',
        width: '100%',
        height: '100%',
    },
    instructions1: {
        fontSize: 30,
        fontFamily: 'Akaju',
        color: '#228b22',
        textAlign: 'left',
        textShadowColor: 'rgba(0, 0, 0, 0.2)',
        textShadowOffset: { width: 1, height: 2 },
        textShadowRadius: 10,
    },
    // Estampillas
    imagePoint: {
        height: 50,
        width: 50,
    },
    txtpuntaje: {
        fontSize: 20,
        fontFamily: 'Ocean',
        color: '#06AED5',
        //margin: 20,
    },
    viewScore: {
        alignItems: 'center',
        borderWidth: 2,
        width: '50%',
        borderRadius: 20,
    },
    overlay: {
        top: 60,
        right: 40,
        borderRadius: 10,
        padding: 10,
        position: 'absolute',
        backgroundColor: 'rgba(255, 255, 255, 0.5)',
        display: 'flex',
        gap: 3,
        alignItems: 'center',
        //borderWidth: 1,
    },

    childOverlay: {
        width: 'max-content',
        // padding: 15,
        //backgroundColor: 'rgba(255, 255, 255, 0.9)',
        display: 'flex',
        flexDirection: 'row',
        gap: 5,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 100,
        //borderWidth: 1,
    },

    pointStyle: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#FF5733',
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 2, height: 2 },
        textShadowRadius: 3,
    },

    // Estilos para el objeto en juego
    gridMain: {
        position: 'fixed',
        top: 40,
        left: 40,
        width: 300,
        height: 300,
        backgroundColor: '#ECF1EC',
    },

    imageBackground: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },

    gridButtonsMain: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },

    buttonContainerMain: {
        width: '50%',
        height: 100,
        borderColor: 'gray',
        borderWidth: 0.2,
    },

    // Estilos para los botones de opciones
    buttons: {
        position: 'absolute',
        right: 180,
        top: 60,
    },

    gridButtons: {
        borderRadius: 10,
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        height: '85%',
        padding: 20,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        width: 280,
    },

    buttonContainer: {
        width: 110,
        marginBottom: 50,
        backgroundColor: '#F57349',
        height: 40,
        borderRadius: 5,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 5,
    },

    buttonText: {
        color: 'white',
        textAlign: 'center',
        fontWeight: 'bold',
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
    },
    modalMessage: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 20,
    },
    closeButton: {
        padding: 10,
        backgroundColor: '#4CAF50',
        borderRadius: 5,
    },
    closeButtonText: {
        color: 'white',
        fontSize: 16,
    },

    titleStyle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#F57349',
        textAlign: 'center',
        marginBottom: 10,
        textShadowOffset: { width: 0.5, height: 0.8 },
        textShadowRadius: 1,
    },
    borderStyle: {
        width: '60%',
        height: 2,
        backgroundColor: '#F57349',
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

export default Act2D
