import React, { useRef, useState, useEffect } from 'react'
import {
    View,
    StyleSheet,
    StatusBar,
    PanResponder,
    Animated,
    Image,
    Text,
    ImageBackground,
    TouchableOpacity,
} from 'react-native'
import { useFonts } from 'expo-font'
import * as ScreenOrientation from 'expo-screen-orientation'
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

const Act4A = ({ navigation }) => {
    // Siguiente pantalla después de un delay
    /*useEffect(() => {
      const timer = setTimeout(() => {
        navigation.navigate('Actividad1A');
      }, 3000);
  
      return () => clearTimeout(timer); // Limpieza al salir de la pantalla
    }, [navigation]);*/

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

    const animaciones = {
        animation: 'rotate',
        duration: 3000,
        easing: 'linear',
        iterationCount: 'infinite',
    }
    const imageUrls = [
        require('../../../../assets/ActImg/Act9-gris.png'), //0
        require('../../../../assets/ActImg/Act9-morado.png'), //1
        require('../../../../assets/ActImg/Act9-naranja.png'), //2
        require('../../../../assets/ActImg/Act9-rosa.png'), //3
        require('../../../../assets/ActImg/Act9-verde.png'), //4
        // ... Add more img
    ]

    //region PANTALLA
    return (
        <ImageBackground
            source={require('../../../../assets/Actfondos/wallpaper4.png')}
            style={styles.container}
        >
            <View style={{ marginLeft: 40, alignSelf: 'flex-start' }}>
                <Text style={styles.instructions1}>
                    Actividad 4: Experiencias Coloridas
                </Text>
            </View>
            <View style={styles.innerContainer}>
                <View style={styles.contenedorActividad}>
                    <View style={styles.viewInstru2}>
                        <View style={{ flex: 0.2, marginTop: 20 }}>
                            <ImageBackground
                                source={require('../../../../assets/bocina.png')}
                                style={styles.imageBocina}
                            ></ImageBackground>
                        </View>
                        <View style={{ borderWidth: 1, flex: 0.5 }}>
                            <Text style={{ fontWeight: 'bold', marginLeft: 5 }}>
                                Despues de usar colores o pinturas, deberas colocar
                                al frente de las combinaciones de colores, los
                                resultados correspondientes.
                            </Text>
                        </View>
                    </View>
                    <View style={{ flex: 1 }}>
                        <View style={styles.viewImgs}>
                            <Image
                                source={require('../../../../assets/ActImg/rojoamarillo.png')}
                                style={styles.imagActivi}
                            ></Image>
                        </View>
                        <View style={styles.viewImgs}>
                            <Image
                                source={require('../../../../assets/ActImg/blancorojo.png')}
                                style={styles.imagActivi}
                            ></Image>
                        </View>
                        <View style={styles.viewImgs}>
                            <Image
                                source={require('../../../../assets/ActImg/negroblanco.png')}
                                style={styles.imagActivi}
                            ></Image>
                        </View>
                        <View style={styles.viewImgs}>
                            <Image
                                source={require('../../../../assets/ActImg/azulrojo.png')}
                                style={styles.imagActivi}
                            ></Image>
                        </View>
                        <View style={styles.viewImgs}>
                            <Image
                                source={require('../../../../assets/ActImg/azulamarillo.png')}
                                style={styles.imagActivi}
                            ></Image>
                        </View>
                    </View>
                    <View style={styles.viewColor}>
                        {imageUrls.slice(0, 5).map((imageUrl, index) => (
                            <DragAndDropImage key={index} imageUrl={imageUrl} />
                        ))}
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
                        navigation.navigate('Actividad5A')
                    }}
                >
                    <Text style={styles.TextoBoton}>--►</Text>
                </TouchableOpacity>
            </View>
        </ImageBackground>
    )
}

//region STYLES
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
        color: '#00bfff',
        textAlign: 'left',
        textShadowColor: 'rgba(0, 0, 0, 0.2)',
        textShadowOffset: { width: 1, height: 2 },
        textShadowRadius: 10,
    },
    viewInstru2: {
        flex: 0.5,
        //flexDirection: 'row',
        //backgroundColor: 'red',
        alignItems: 'center',
        //marginLeft: 10,

        //borderColor: 'red',
        //justifyContent: 'space-between',
    },
    imageBocina: {
        width: 40,
        height: 40,
        resizeMode: 'contain',
        marginStart: 10,
    },
    innerContainer: {
        //backgroundColor: 'gray',
        flex: 0.96,
        justifyContent: 'space-between',
        flexDirection: 'row',
        width: '90%',
    },
    contenedorActividad: {
        flexDirection: 'row',
        flex: 0.78,
        backgroundColor: 'rgba(255, 255, 255, 0.85)',
        borderRadius: 30,
        alignContent: 'space-between',
        /* borderStyle: 'dashed',
        borderWidth: 2,
        borderColor: '#5f9ea0', */
    },
    blurPuntaje: {
        flex: 0.2,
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
        fontSize: 24,
        fontFamily: 'Ocean',
        color: '#06AED5',
        margin: 20,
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
    imagActivi: {
        width: 250,
        height: 70,
        resizeMode: 'contain',
    },
    viewImgs: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    image: {
        width: 60,
        height: 60,
        resizeMode: 'contain',
    },
    viewColor: {
        borderWidth: 4,
        flex: 0.5,
        alignItems: 'center',
        borderRadius: 20,
        margin: 10,
    },
})

export default Act4A
