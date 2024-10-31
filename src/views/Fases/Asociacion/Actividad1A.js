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
import { BlurView } from 'expo-blur'
import * as Animatable from 'react-native-animatable'

const DragAndDropImage = ({ imageUrl }) => {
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

    const [fontsLoaded] = useFonts({
        Akaju: require('../../../../assets/fonts/Akaju.otf'),
        Ocean: require('../../../../assets/fonts/SuperOcean.ttf'),
    })

    if (!fontsLoaded) {
        return null
    }

    const imageUrls = [
        require('../../../../assets/ActImg/Act2-Cereza.png'), //0
        require('../../../../assets/ActImg/Act2-Flamenco.png'), //1
        require('../../../../assets/ActImg/Act2-Fresa.png'), //2
        require('../../../../assets/ActImg/Act2-Guacamaya.png'), //3
        require('../../../../assets/ActImg/Act2-Mora.png'), //4
        require('../../../../assets/ActImg/Act2-Uva.png'),
        require('../../../../assets/ActImg/Act2-Pelicano.png'), //5
        require('../../../../assets/ActImg/Act2-Tucan.png'),
        // ... Add more img
    ]

    const animaciones = {
        animation: 'rotate',
        duration: 3000,
        easing: 'linear',
        iterationCount: 'infinite',
    }

    //region PANTALLA
    return (
        <ImageBackground
            source={require('../../../../assets/Actfondos/wallpaper7.png')}
            style={styles.container}
        >
            <View style={{ marginLeft: 40, alignSelf: 'flex-start' }}>
                <Text style={styles.instructions1}>
                    Actividad 1: ¡Encuentra el par!
                </Text>
            </View>

            <View style={styles.innerContainer}>
                <View id='Contenedor actividad' style={styles.contenedorActividad}>
                    <View id='cont izquierdo externo' style={{ flex: 1 }}>
                        <View style={styles.viewInstru2}>
                            <Text>
                                Selecciona el objeto y desliza hasta que encuentres
                                el par correcto
                                {''}
                            </Text>
                            <Image
                                source={require('../../../../assets/bocina.png')}
                                style={styles.imageBocina}
                            ></Image>
                        </View>
                        <View
                            id='Contenedor izquierdo interno <-'
                            style={styles.contenedorIzq}
                        >
                            <View style={styles.filaDeImagenes}>
                                {imageUrls.slice(0, 4).map((imageUrl, index) => (
                                    <DragAndDropImage
                                        key={index}
                                        imageUrl={imageUrl}
                                    />
                                ))}
                            </View>
                            <View style={styles.filaDeImagenes}>
                                {imageUrls.slice(4, 8).map((imageUrl, index) => (
                                    <DragAndDropImage
                                        key={index}
                                        imageUrl={imageUrl}
                                    />
                                ))}
                            </View>
                        </View>
                    </View>

                    <View id='Contenedor derecho ->' style={styles.contenedorDer}>
                        <View style={styles.containerChocoViews}>
                            <View style={styles.containerChoco}>
                                <Image
                                    source={require('../../../../assets/ActImg/Act2-Pollito.png')}
                                    style={styles.image}
                                ></Image>
                            </View>
                            <View style={styles.containerChoco}>
                                <Image
                                    source={require('../../../../assets/ActImg/Act2-Sandia.png')}
                                    style={styles.image}
                                ></Image>
                            </View>
                        </View>

                        <View style={styles.containerChocoViews}>
                            <View style={styles.containerChoco}></View>
                            <View style={styles.containerChoco}></View>
                        </View>

                        <View style={styles.containerChocoViews}>
                            <View style={styles.containerChoco}></View>
                            <View style={styles.containerChoco}></View>
                        </View>
                        <View style={styles.containerChocoViews}>
                            <View style={styles.containerChoco}></View>
                            <View style={styles.containerChoco}></View>
                        </View>
                        <View style={styles.containerChocoViews}>
                            <View style={styles.containerChoco}></View>
                            <View style={styles.containerChoco}></View>
                        </View>
                    </View>
                </View>

                <BlurView intensity={200} style={styles.blurPuntaje}>
                    <View>
                        <Text style={styles.txtpuntaje}>PUNTAJE</Text>
                    </View>
                    <View style={styles.viewScore}>
                        <Text style={{ fontSize: 40 }}>0</Text>
                    </View>
                    <View style={{ flexDirection: 'row' }}>
                        <View>
                            <Animatable.Image
                                {...animaciones}
                                style={styles.estampillas}
                                source={require('../../../../assets/estampillas/estampillaAmarilla.png')}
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
                                source={require('../../../../assets/estampillas/estampillaAzul.png')}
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
                                source={require('../../../../assets/estampillas/estampillaMorada.png')}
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
    innerContainer: {
        //backgroundColor: 'pink',
        //backgroundColor: 'rgba(255, 255, 255, 0)',
        flex: 0.96,
        /* borderTopWidth: 2,
        borderRightWidth: 2,
        borderLeftWidth: 2,
        borderBottomWidth: 2,
        borderStyle: 'dashed', */
        //borderColor: '#5f9ea0',
        justifyContent: 'space-between',
        flexDirection: 'row',
        width: '90%',
    },
    contenedorActividad: {
        flexDirection: 'row',
        flex: 0.78,
        //justifyContent: 'space-between',
        //backgroundColor: 'pink',
        backgroundColor: 'rgba(255, 255, 255, 0.85)',
        borderRadius: 30,
        alignContent: 'space-between',
        /* borderStyle: 'dashed',
        borderWidth: 3,
        borderColor: '#5f9ea0', */
    },
    contenedorIzq: {
        flex: 1,
    },
    contenedorDer: {
        flex: 0.5,
        alignItems: 'center',
    },
    containerChoco: {
        flex: 0.5,
        borderWidth: 2,
        borderColor: '#ffd700',
        height: 60,
        alignItems: 'center',
    },
    containerChocoViews: {
        flexDirection: 'row',
        height: '20%',
        width: '62%',
        alignItems: 'center',
    },
    filaDeImagenes: {
        flexDirection: 'row',
        marginTop: 30,
    },
    imageContainer: {
        width: 100,
        height: 100,
        //justifyContent: 'flex-start',
        alignItems: 'center',
        //marginLeft: -7,
        marginTop: 10,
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
    imageBocina: {
        width: 30,
        height: 30,
        resizeMode: 'contain',
        marginTop: 4,
    },
    instructions1: {
        fontSize: 30,
        fontFamily: 'Akaju',
        color: '#fafad2',
        textAlign: 'left',
    },
    instructions2: {},
    viewInstru2: {
        flexDirection: 'row',
        //backgroundColor: 'green',
        //alignItems: 'center',
        marginLeft: 20,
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
    txtpuntaje: {
        fontSize: 24,
        fontFamily: 'Ocean',
        color: '#06AED5',
        margin: 20,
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
