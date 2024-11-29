import React, { useRef, useState, useEffect, useCallback } from 'react'
import {
    View,
    PanResponder,
    Animated,
    Text,
    findNodeHandle,
    UIManager,
    StatusBar,
    Image,
    Alert,
    Modal,
    Button,
    SafeAreaView,
    ImageBackground,
} from 'react-native'
import styles from './appStyle'
import * as ScreenOrientation from 'expo-screen-orientation'
import { useFonts } from 'expo-font'
import { BlurView } from 'expo-blur'
import * as SplashScreen from 'expo-splash-screen'
import * as Animatable from 'react-native-animatable'

const Act5cL1 = ({ navigation }) => {
    const [attempts, setAttempts] = useState(6)
    const [correctPlacements, setCorrectPlacements] = useState(0)
    const [stamp, setStamp] = useState(null)
    const [modalVisible, setModalVisible] = useState(false)
    //const navigation = useNavigation()
    const [scenarios, setScenarios] = useState({
        hospital: { id: 'hospital', coords: null },
        classroom: { id: 'classroom', coords: null },
    })

    const [items, setItems] = useState([
        {
            id: 'profesora',
            type: 'person',
            target: 'classroom',
            pan: useRef(new Animated.ValueXY()).current,
            initialPan: { x: 0, y: 0 },
            image: require('../../../../../assets/act5Img/profesora.png'),
        },
        {
            id: 'enfermera',
            type: 'person',
            target: 'hospital',
            pan: useRef(new Animated.ValueXY()).current,
            initialPan: { x: 0, y: 0 },
            image: require('../../../../../assets/act5Img/enfermeras.png'),
        },
        {
            id: 'lapiz',
            type: 'object',
            target: 'classroom',
            pan: useRef(new Animated.ValueXY()).current,
            initialPan: { x: 0, y: 0 },
            image: require('../../../../../assets/act5Img/lapiz.png'),
        },
        {
            id: 'jeringa',
            type: 'object',
            target: 'hospital',
            pan: useRef(new Animated.ValueXY()).current,
            initialPan: { x: 0, y: 0 },
            image: require('../../../../../assets/act5Img/jeringa.png'),
        },
    ])

    const hospitalRef = useRef(null)
    const classroomRef = useRef(null)

    useEffect(() => {
        navigation.setOptions({
            headerShown: false,
        })
        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE)

        if (correctPlacements === items.length) {
            setStamp('morada')
            setModalVisible(true)
            resetItemsPosition()
            shuffleItems()
            setAttempts(6)
            setCorrectPlacements(0)
        } else if (attempts <= 0) {
            const correctPeople = items.filter(
                item => item.type === 'person' && item.isCorrect
            )
            const correctObjects = items.filter(
                item => item.type === 'object' && item.isCorrect
            )

            const totalCorrect = correctPeople.length + correctObjects.length

            if (totalCorrect === 0) {
                Alert.alert(
                    'No tienes más intentos',
                    'Por favor, intenta nuevamente',
                    [
                        {
                            text: 'Aceptar',
                            onPress: () => {
                                resetItemsPosition()
                                shuffleItems()
                                setAttempts(6)
                            },
                        },
                    ]
                )
            } else if (totalCorrect === 1) {
                setStamp('amarilla')
                setModalVisible(true)
                resetItemsPosition()
                shuffleItems()
                setAttempts(6)
                setCorrectPlacements(0)
            } else if (totalCorrect >= 2 && totalCorrect <= 4) {
                setStamp('morada')
                setModalVisible(true)
                resetItemsPosition()
                shuffleItems()
                setAttempts(6)
            }
        }

        return () => {
            ScreenOrientation.unlockAsync()
        }
    }, [correctPlacements, attempts, items])

    const getStampImage = () => {
        switch (stamp) {
            case 'amarilla':
                return require('../../../../../assets/estampillas/estampillaAmarilla.png')
            case 'morada':
                return require('../../../../../assets/estampillas/estampillaMorada.png')
            default:
                return null
        }
    }
    const resetItemsPosition = () => {
        setItems(prevObjects =>
            prevObjects.map(object => {
                object.pan.setValue({ x: 0, y: 0 })
                return object
            })
        )
    }

    const isCorrectPlace = (x, y, targetId) => {
        const scenario = scenarios[targetId]
        if (scenario && scenario.coords) {
            const { x: sx, y: sy, width, height } = scenario.coords
            const isCorrect =
                x >= sx && x <= sx + width && y >= sy && y <= sy + height

            if (isCorrect) {
                setCorrectPlacements(prev => prev + 1)
            } else {
                setAttempts(prev => prev - 1)
            }

            return isCorrect
        }
        return false
    }
    const shuffleItems = () => {
        setItems(prevObjects => {
            const shuffled = [...prevObjects].sort(() => Math.random() - 0.5)
            return shuffled
        })
    }
    const measureScenarios = () => {
        UIManager.measure(
            findNodeHandle(hospitalRef.current),
            (x, y, width, height, pageX, pageY) => {
                console.log('Hospital coords:', { pageX, pageY, width, height })
                setScenarios(prev => ({
                    ...prev,
                    hospital: {
                        ...prev.hospital,
                        coords: { x: pageX, y: pageY, width, height },
                    },
                }))
            }
        )
        UIManager.measure(
            findNodeHandle(classroomRef.current),
            (x, y, width, height, pageX, pageY) => {
                console.log('Classroom coords:', { pageX, pageY, width, height })
                setScenarios(prev => ({
                    ...prev,
                    classroom: {
                        ...prev.classroom,
                        coords: { x: pageX, y: pageY, width, height },
                    },
                }))
            }
        )
    }

    useEffect(() => {
        setTimeout(measureScenarios, 1000)
    }, [])

    const createPanResponder = object => {
        return PanResponder.create({
            onMoveShouldSetPanResponder: () => true,
            onPanResponderMove: Animated.event(
                [null, { dx: object.pan.x, dy: object.pan.y }],
                { useNativeDriver: false }
            ),
            onPanResponderRelease: (e, gesture) => {
                const isCorrect = isCorrectPlace(
                    gesture.moveX,
                    gesture.moveY,
                    object.target
                )
                if (isCorrect) {
                    console.log(
                        `¡Correcto! ${object.id} colocado en ${object.target}`
                    )
                } else {
                    console.log(
                        `Incorrecto, ${object.id} debe ir en ${object.target}`
                    )
                    Animated.spring(object.pan, {
                        toValue: { x: 0, y: 0 },
                        useNativeDriver: false,
                    }).start()
                }
            },
        })
    }

    const updateScenarioCoords = (scenarioId, event) => {
        const { x, y, width, height } = event.nativeEvent.layout
        setScenarios(prev => ({
            ...prev,
            [scenarioId]: { ...prev[scenarioId], coords: { x, y, width, height } },
        }))
    }
    const [fontsLoaded] = useFonts({
        Akaju: require('../../../../../assets/fonts/Akaju.otf'),
        Ocean: require('../../../../../assets/fonts/SuperOcean.ttf'),
    })

    /*  useEffect(() => {
        async function prepare() {
            await SplashScreen.preventAutoHideAsync()
        }
        prepare()
    }, []) */

    const onLayout = useCallback(async () => {
        if (fontsLoaded) {
            await SplashScreen.hideAsync()
        }
    }, [fontsLoaded])

    if (!fontsLoaded) return null

    const animaciones = {
        animation: 'rotate',
        duration: 3000,
        easing: 'linear',
        iterationCount: 'infinite',
    }

    return (
        <View style={{ flex: 1 }} onLayout={onLayout}>
            <StatusBar />
            <SafeAreaView>
                <ImageBackground
                    source={require('../../../../../assets/Actfondos/wallpaper1.png')}
                    style={styles.container}
                >
                    <View
                        id='contenedor titulo+intento'
                        style={{
                            flex: 1,
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            position: 'absolute',
                            width: '100%',
                            paddingHorizontal: 20,
                        }}
                    >
                        <View style={{ flexDirection: 'column' }}>
                            <Text style={styles.text}>
                                Actividad 5:Visitando lugares{' '}
                            </Text>
                        </View>
                        <View style={{ flexDirection: 'column' }}>
                            <Text style={styles.text}>Intentos :{attempts}</Text>
                        </View>
                    </View>
                    <View style={styles.innerContainer}>
                        <View style={styles.activityContainer}>
                            <View style={{ flex: 1, marginBottom: 40 }}>
                                <View
                                    style={{
                                        flex: 1,
                                        alignItems: 'center',
                                        justifyContent: 'space-evenly',
                                        flexDirection: 'row',
                                        zIndex: 3,
                                        position: 'relative',
                                    }}
                                >
                                    {items.map(object => (
                                        <Animated.View
                                            key={object.id}
                                            style={[
                                                object.pan.getLayout(),
                                                {
                                                    zIndex: 3,
                                                    //resizeMode: 'container',
                                                    flexWrap: 'wrap',
                                                    //overflow: 'hidden',
                                                    //borderWidth: 1,
                                                },
                                            ]}
                                            {...createPanResponder(object)
                                                .panHandlers}
                                        >
                                            <Image
                                                source={object.image}
                                                style={{
                                                    width: 90,
                                                    height: 90,
                                                    //resizeMode: 'contain',
                                                    //borderWidth: 1,
                                                }}
                                            />
                                        </Animated.View>
                                    ))}
                                </View>
                                <View
                                    style={{
                                        flex: 1,
                                        position: 'relative',
                                        zIndex: 2,
                                        marginTop: 50,
                                        //marginBottom: 10,
                                    }}
                                >
                                    <Image
                                        source={require('../../../../../assets/act5Img/Carretera.png')}
                                        style={{ width: '100%', height: 90 }}
                                    />
                                </View>
                            </View>
                            <View
                                style={{
                                    flex: 1,
                                    alignItems: 'center',
                                    //justifyContent: 'center',
                                    flexDirection: 'row',
                                    justifyContent: 'space-evenly',
                                    //marginTop: 15,
                                }}
                            >
                                <View
                                    ref={hospitalRef}
                                    onLayout={e => {
                                        updateScenarioCoords('hospital', e)
                                    }}
                                    style={{ width: 120, height: 120 }}
                                >
                                    <Image
                                        source={require('../../../../../assets/act5Img/hospital.png')}
                                        style={{ height: 100, width: 100 }}
                                    />
                                </View>
                                <View
                                    ref={classroomRef}
                                    onLayout={e =>
                                        updateScenarioCoords('classroom', e)
                                    }
                                    style={{ width: 120, height: 120 }}
                                >
                                    <Image
                                        source={require('../../../../../assets/act5Img/school.png')}
                                        style={{ height: 80, width: 100 }}
                                    />
                                </View>
                            </View>
                            {modalVisible && stamp && (
                                <View style={styles.containerModal}>
                                    <Modal
                                        animationType='slide'
                                        transparent={true}
                                        visible={modalVisible}
                                        onRequestClose={() => setModalVisible(false)}
                                    >
                                        <View style={styles.modalOverlay}>
                                            <View style={styles.alertContainer}>
                                                <Image
                                                    source={getStampImage()}
                                                    style={styles.image}
                                                />
                                                <Button
                                                    title='Aceptar'
                                                    onPress={() => {
                                                        setModalVisible(false)
                                                        if (stamp === 'morada') {
                                                            console.log(
                                                                'Navegación a level2'
                                                            )
                                                            navigation.navigate(
                                                                'Actividad5cL2'
                                                            )
                                                            resetItemsPosition()
                                                            shuffleItems()
                                                            setAttempts(6)
                                                        }
                                                    }}
                                                />
                                            </View>
                                        </View>
                                    </Modal>
                                </View>
                            )}
                        </View>
                        <BlurView intensity={200} style={styles.blurPuntaje}>
                            <View>
                                <Text style={styles.txtpuntaje}>PUNTAJE</Text>
                            </View>
                            <View style={styles.viewScore}>
                                <Text style={{ fontSize: 40 }}>0</Text>
                            </View>
                            <View style={{ flexDirection: 'row', marginTop: 20 }}>
                                <View>
                                    <Animatable.Image
                                        {...animaciones}
                                        style={styles.estampillas}
                                        source={require('../../../../../assets/estampillas/estampillaAmarilla.png')}
                                    />
                                </View>
                                <View
                                    style={{
                                        alignSelf: 'flex-end',
                                        flexDirection: 'row',
                                    }}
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
                                        source={require('../../../../../assets/estampillas/estampillaAzul.png')}
                                    />
                                </View>
                                <View
                                    style={{
                                        alignSelf: 'flex-end',
                                        flexDirection: 'row',
                                    }}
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
                                        source={require('../../../../../assets/estampillas/estampillaMorada.png')}
                                    />
                                </View>
                                <View
                                    style={{
                                        alignSelf: 'flex-end',
                                        flexDirection: 'row',
                                    }}
                                >
                                    <Text style={styles.txtPuntajeInterno}> x </Text>
                                    <Text style={styles.txtPuntajeInterno}>0</Text>
                                </View>
                            </View>
                        </BlurView>
                    </View>
                </ImageBackground>
            </SafeAreaView>
        </View>
    )
}

export default Act5cL1
