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
import { useFonts } from 'expo-font'
import { imageUrls } from '../../../utils/constants/images.constants'
import Titles from '../../../components/Titles'
import Points from '../../../components/Points'
import Descriptions from '../../../components/Descriptions/Descriptions'
import BoxImg from '../../../components/BoxImg'

const Act1A = ({ navigation }) => {
    useEffect(() => {
        navigation.setOptions({
            headerShown: false,
        })
        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE)

        return () => {
            ScreenOrientation.unlockAsync()
        }
    }, [])
    const DragDropImg = ({ imageUrl }) => {
        const position = useRef(new Animated.ValueXY()).current
        const [dragging, setDragging] = useState(false)

        //La magia
        const panResponder = useRef(
            PanResponder.create({
                onStartShouldSetPanResponder: () => true,
                onMoveShouldSetPanResponder: () => true,
                onPanResponderGrant: () => {
                    position.setOffset({
                        x: position.x._value,
                        y: position.y._value,
                    })
                    position.setValue({ x: 0, y: 0 })
                    setDragging(true)
                },
                onPanResponderMove: Animated.event(
                    [
                        null,
                        {
                            dx: position.x,
                            dy: position.y,
                        },
                    ],
                    { useNativeDriver: false },
                ),
                onPanResponderRelease: () => {
                    position.flattenOffset()
                    setDragging(false)
                },
            }),
        ).current

        return (
            <Animated.View
                style={[
                    styles.imageContainer,
                    {
                        transform: position.getTranslateTransform(),
                        opacity: dragging ? 0.6 : 3,
                    },
                ]}
                {...panResponder.panHandlers}
            >
                <Image style={styles.image} source={imageUrl} />
            </Animated.View>
        )
    }
    const [fontsLoaded] = useFonts({
        Akaju: require('../../../assets/fonts/Akaju.otf'),
        Ocean: require('../../../assets/fonts/SuperOcean.ttf'),
    })

    if (!fontsLoaded) {
        return null
    }
    //region PANTALLA
    return (
        <ImageBackground
            source={require('../../../assets/Actfondos/wallpaper7.png')}
            style={styles.container}
        >
            <Titles title='Actividad 1: ¡Encuentra el par!' />
            <View style={styles.innerContainer}>
                <View id='Contenedor actividad' style={styles.contenedorActividad}>
                    <View style={styles.contenedorIzq}>
                        <Descriptions descriptions='Selecciona el objeto y desliza hasta que encuentres el par correcto' />
                        <View style={styles.filaDeImagenes}>
                            {imageUrls.map((imageUrl, index) => (
                                <DragDropImg key={index} imageUrl={imageUrl.img} />
                            ))}
                        </View>
                    </View>

                    <View id='Contenedor derecho ->' style={styles.contenedorDer}>
                        <View style={styles.containerChoco}>
                            {imageUrls.map((imageUrl, index) => (
                                <BoxImg imageUrl={imageUrl} key={index} />
                            ))}
                        </View>
                    </View>
                </View>
                <Points />
            </View>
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
        paddingHorizontal: 10,
    },
    containerChoco: {
        borderWidth: 2,
        borderColor: '#ffd700',
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-around',
        padding: 10,
        height: 280,
        width: 180,
        gap: 5,
    },
    innerContainer: {
        flex: 0.96,
        justifyContent: 'space-between',
        flexDirection: 'row',
        width: '100%',
    },
    contenedorActividad: {
        display: 'flex',
        flexDirection: 'row',
        flex: 0.78,
        //backgroundColor: 'blue',
        justifyContent: 'space-between',
        backgroundColor: 'rgba(255, 255, 255, 0.85)',
        borderRadius: 30,
    },
    contenedorIzq: {
        width: '70%',
        alignItems: 'center',
    },
    contenedorDer: {
        width: '30%',
        paddingTop: 10,
        display: 'flex',
    },

    filaDeImagenes: {
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        //backgroundColor: 'pink',
        width: '90%',
        height: 220,
        marginTop: 10,
        gap: 6,
    },
    imageContainer: {
        display: 'flex',
        justifyContent: 'center',
        width: 100,
        height: 70,
        alignItems: 'center',
    },
    image: {
        width: 50,
        height: 50,
        borderRadius: 8,
        resizeMode: 'contain',
        borderWidth: 2,
        borderColor: '#b8860b',
        marginTop: 4,
    },

    instructions2: {},

    viewScore: {
        alignItems: 'center',
        borderWidth: 2,
        width: '50%',
        borderRadius: 20,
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
})

export default Act1A
