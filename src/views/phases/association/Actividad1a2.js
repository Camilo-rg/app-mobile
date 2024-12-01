import React, { useState, useRef, useEffect } from 'react'
import {
    View,
    Text,
    StyleSheet,
    Image,
    StatusBar,
    Alert,
    PanResponder,
    ImageBackground,
    TouchableOpacity,
    Dimensions,
} from 'react-native'
import * as Animatable from 'react-native-animatable'
import Svg, { Line } from 'react-native-svg'
import * as ScreenOrientation from 'expo-screen-orientation'
import * as Font from 'expo-font'
import { useFonts } from 'expo-font'
import * as Speech from 'expo-speech'
import { BlurView } from 'expo-blur'

const imagesInfo = [
    {
        id: 1,
        src: require('../../../../assets/ActImg/Act1-Naranja.png'),
        matchedId: 2,
        coords: { x: 30, y: 10, width: 50, height: 50 },
    },
    {
        id: 2,
        src: require('../../../../assets/ActImg/Act1-Naranja.png'),
        matchedId: 1,
        coords: { x: 530, y: 230, width: 50, height: 50 },
    },
    {
        id: 3,
        src: require('../../../../assets/ActImg/Act1-Silla.png'),
        matchedId: 4,
        coords: { x: 30, y: 230, width: 100, height: 100 },
    },
    {
        id: 4,
        src: require('../../../../assets/ActImg/Act1-Silla.png'),
        matchedId: 3,
        coords: { x: 530, y: 120, width: 100, height: 100 },
    },
    {
        id: 5,
        src: require('../../../../assets/ActImg/Act2-Pollito.png'),
        matchedId: 6,
        coords: { x: 30, y: 130, width: 100, height: 100 },
    },
    {
        id: 6,
        src: require('../../../../assets/ActImg/Act2-Pollito.png'),
        matchedId: 5,
        coords: { x: 530, y: 10, width: 100, height: 100 },
    },
]

const Act1A = ({ navigation }) => {
    const screenWidth = Dimensions.get('window').width
    const containerRef = useRef(null)
    const [lineCoords, setLineCoords] = useState(null)
    const [startImage, setStartImage] = useState(null)
    const [score, setScore] = useState(0)
    const [showCongrats, setShowCongrats] = useState(false)
    const [pairsCompleted, setPairsCompleted] = useState(0)
    const [visibleImages, setVisibleImages] = useState(imagesInfo?.map(() => true))

    /*const speak = (text) => {
        Speech.speak(text, {
            language: 'es-ES',
            voice: 'es-es-x-eed-local'
        });
    }; 

    setTimeout(() => { 
        speak('Une los objetos que son iguales');
    }, 1000);*/

    const ResponsiveText = ({ children }) => {
        const fontSize = screenWidth < 350 ? 16 : 17 // Ajusta los valores según sea necesario
        return <Text style={[styles.txtpuntaje, { fontSize }]}>{children}</Text>
    }

    useEffect(() => {
        //console.log('Showcontra: ', showCongrats)
        //console.log('Score actualizado: ', score)
        navigation.setOptions({
            headerShown: false,
        })
        // Bloquear la orientación a horizontal al entrar en la pantalla
        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE)

        if (score === 3) {
            setShowCongrats(true)
        }

        // Desbloquear la orientación al salir de la pantalla
        /* return () => {
            ScreenOrientation.unlockAsync()
        } */
    }, [score])

    const [fontsLoaded] = useFonts({
        Akaju: require('../../../../assets/fonts/Akaju.otf'),
        Ocean: require('../../../../assets/fonts/SuperOcean.ttf'),
    })

    if (!fontsLoaded) {
        return null
    }

    const panResponder = PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderGrant: (evt, gestureState) => {
            containerRef.current.measure((fx, fy, width, height, px, py) => {
                const startImage = findImage(
                    gestureState.x0 - px,
                    gestureState.y0 - py,
                )
                if (startImage) {
                    setStartImage(startImage)
                    setLineCoords({
                        x1: gestureState.x0 - px,
                        y1: gestureState.y0 - py,
                        x2: gestureState.x0 - px,
                        y2: gestureState.y0 - py,
                    })
                }
            })
        },
        onPanResponderMove: (evt, gestureState) => {
            if (!startImage || !lineCoords) {
                return
            }
            containerRef.current.measure((fx, fy, width, height, px, py) => {
                setLineCoords(prev => ({
                    ...prev,
                    x2: gestureState.moveX - px,
                    y2: gestureState.moveY - py,
                }))
            })
        },
        onPanResponderRelease: (evt, gestureState) => {
            if (!startImage || !lineCoords) return

            const finalX = evt.nativeEvent.pageX
            const finalY = evt.nativeEvent.pageY

            containerRef.current.measure((fx, fy, width, height, px, py) => {
                const endImageX = finalX - px
                const endImageY = finalY - py
                const endImage = findImage(endImageX, endImageY)

                if (endImage && startImage.id === endImage.matchedId) {
                    Alert.alert('Correcto', '¡Has conectado un par correctamente!')

                    const newScore = score + 1
                    //console.log("Incrementando score a: ", newScore);
                    setScore(prev => prev + 1)

                    if (newScore % 3 === 0) setPairsCompleted(pairsCompleted + 1)

                    const newVisibleImages = [...visibleImages]
                    newVisibleImages[
                        imagesInfo.findIndex(img => img.id === startImage.id)
                    ] = false
                    newVisibleImages[
                        imagesInfo.findIndex(img => img.id === endImage.id)
                    ] = false
                    setVisibleImages(newVisibleImages)

                    //setScore(score => score + 1);
                } else {
                    Alert.alert('Intenta de nuevo ', 'No es un par correcto.')
                }
                resetDrawing()
            })
        },
    })

    const findImage = (x, y) => {
        return imagesInfo.find(
            image =>
                x >= image.coords.x &&
                x <= image.coords.x + image.coords.width &&
                y >= image.coords.y &&
                y <= image.coords.y + image.coords.height,
        )
    }

    const resetDrawing = () => {
        setLineCoords(null)
        setStartImage(null)
    }

    //region PANTALLA
    return (
        <ImageBackground
            source={require('../../../../assets/Actfondos/wallpaper3.png')}
            style={styles.container}
            resizeMode='stretch'
        >
            <StatusBar hidden={true} />
            <View style={{ marginLeft: 40, alignSelf: 'flex-start', flex: 1 }}>
                <Text style={styles.instructions1}>Actividad 1: Parejitas</Text>
            </View>

            <View
                style={{
                    flexDirection: 'row',
                    flex: 6,
                    width: '90%',
                    justifyContent: 'space-between',
                }}
            >
                <View
                    ref={containerRef}
                    style={styles.container2}
                    {...panResponder.panHandlers}
                >
                    <Text style={{ top: '-47%', fontWeight: 'bold' }}>
                        Une los objetos que son iguales{' '}
                    </Text>
                    {lineCoords && (
                        <Svg style={StyleSheet.absoluteFill}>
                            <Line
                                x1={lineCoords.x1.toString()}
                                y1={lineCoords.y1.toString()}
                                x2={lineCoords.x2.toString()}
                                y2={lineCoords.y2.toString()}
                                stroke='black'
                                strokeWidth='2'
                            />
                        </Svg>
                    )}
                    {imagesInfo.map(
                        (image, index) =>
                            visibleImages[index] && (
                                <View
                                    key={image.id}
                                    style={{
                                        position: 'absolute',
                                        left: image.coords.x,
                                        top: image.coords.y,
                                    }}
                                >
                                    <Image source={image.src} style={styles.image} />
                                </View>
                            ),
                    )}
                </View>

                <BlurView
                    intensity={200}
                    style={{
                        flex: 0.18,
                        overflow: 'hidden',
                        borderRadius: 30,
                        alignItems: 'center',
                    }}
                >
                    <View>
                        <ResponsiveText>PUNTAJE</ResponsiveText>
                        {/* <Text style={styles.txtpuntaje}>PUNTAJE</Text> */}
                    </View>
                    <View
                        style={{
                            alignItems: 'center',
                            borderWidth: 2,
                            width: '50%',
                            borderRadius: 20,
                        }}
                    >
                        <Text style={{ fontSize: 40 }}>0</Text>
                    </View>
                    <View style={{ flexDirection: 'row' }}>
                        <View>
                            <Animatable.Image
                                animation='rotate'
                                duration={3000}
                                easing='linear'
                                iterationCount='infinite'
                                style={styles.estampillas}
                                source={require('../../../../assets/estampillas/estampillaAmarilla.png')}
                            />
                        </View>
                        <View
                            style={{ alignSelf: 'flex-end', flexDirection: 'row' }}
                        >
                            <Text
                                style={{
                                    fontSize: 30,
                                    fontWeight: 'bold',
                                    color: '#06AED5',
                                }}
                            >
                                x{' '}
                            </Text>
                            <Text
                                style={{
                                    fontSize: 30,
                                    fontWeight: 'bold',
                                    color: '#06AED5',
                                }}
                            >
                                {pairsCompleted}
                            </Text>
                        </View>
                    </View>
                    <View style={{ flexDirection: 'row' }}>
                        <View>
                            <Animatable.Image
                                animation='rotate'
                                duration={3000}
                                easing='linear'
                                iterationCount='infinite'
                                style={styles.estampillas}
                                source={require('../../../../assets/estampillas/estampillaAzul.png')}
                            />
                        </View>
                        <View
                            style={{ alignSelf: 'flex-end', flexDirection: 'row' }}
                        >
                            <Text
                                style={{
                                    fontSize: 30,
                                    fontWeight: 'bold',
                                    color: '#06AED5',
                                }}
                            >
                                x{' '}
                            </Text>
                            <Text
                                style={{
                                    fontSize: 30,
                                    fontWeight: 'bold',
                                    color: '#06AED5',
                                }}
                            >
                                0
                            </Text>
                        </View>
                    </View>
                    <View style={{ flexDirection: 'row' }}>
                        <View>
                            <Animatable.Image
                                animation='rotate'
                                duration={3000}
                                easing='linear'
                                iterationCount='infinite'
                                style={styles.estampillas}
                                source={require('../../../../assets/estampillas/estampillaMorada.png')}
                            />
                        </View>
                        <View
                            style={{ alignSelf: 'flex-end', flexDirection: 'row' }}
                        >
                            <Text
                                style={{
                                    fontSize: 30,
                                    fontWeight: 'bold',
                                    color: '#06AED5',
                                }}
                            >
                                x{' '}
                            </Text>
                            <Text
                                style={{
                                    fontSize: 30,
                                    fontWeight: 'bold',
                                    color: '#06AED5',
                                }}
                            >
                                0
                            </Text>
                        </View>
                    </View>
                </BlurView>
            </View>

            {/* {showCongrats && (
                <TouchableOpacity
                    style={styles.congratsContainer}
                    onPress={() => navigation.navigate('Actividad2')}
                >
                    <Text style={styles.congratsText}>
                        Felicidades, ganaste Hernesto!!
                    </Text>
                </TouchableOpacity>
            )} */}
            <View style={{ alignSelf: 'flex-end' }}>
                <TouchableOpacity
                    style={styles.cajaBoton}
                    onPress={() => {
                        navigation.navigate('Actividad2A')
                    }}
                >
                    <Text style={styles.TextoBoton}>--►</Text>
                </TouchableOpacity>
            </View>
        </ImageBackground>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    container2: {
        flex: 0.8,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        borderRadius: 30,
        /* borderStyle: 'dashed',
        borderWidth: 2,
        borderColor: '#5f9ea0', */
    },
    image: {
        width: 70,
        height: 70,
        borderRadius: 20,
        resizeMode: 'stretch',
        borderColor: 'black',
        borderWidth: 2,
    },
    estampillas: {
        width: 55,
        height: 55,
        resizeMode: 'stretch',
    },
    instructions1: {
        fontSize: 40,
        fontFamily: 'Akaju',
        color: '#06AED5',
    },
    txtpuntaje: {
        fontSize: 24,
        fontFamily: 'Ocean',
        color: '#06AED5',
        margin: 20,
    },
    cajaBoton: {
        backgroundColor: '#525FE1',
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
    congratsContainer: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.8)', // Hacer el fondo ligeramente opaco
    },
    congratsText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#06AED5',
    },
})

export default Act1A
