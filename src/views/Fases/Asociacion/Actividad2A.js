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
import { LinearGradient } from 'expo-linear-gradient'

const Act2A = ({ navigation }) => {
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
        ScreenOrientation.getOrientationAsync().then(orientation => {
            if (orientation !== ScreenOrientation.Orientation.LANDSCAPE) {
                ScreenOrientation.lockAsync(
                    ScreenOrientation.OrientationLock.LANDSCAPE
                )
            }
        })

        /* return () => {
            ScreenOrientation.unlockAsync()
        } */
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

    //region PANTALLA
    return (
        <ImageBackground
            source={require('../../../../assets/Actfondos/wallpaper3.png')}
            style={styles.container}
        >
            <View style={{ marginLeft: 40, alignSelf: 'flex-start' }}>
                <Text style={styles.instructions1}>
                    Actividad 2: La gran conexion
                </Text>
            </View>
            <View style={styles.innerContainer}>
                <View id='Contenedor actividad' style={styles.contenedorActividad}>
                    <View style={styles.viewInstru2}>
                        <View style={{ flex: 1.4 }}>
                            <Text style={{ fontSize: 15 }}>
                                Identifica las partes del cuerpo en color y junta con
                                sus correspondientes en escala de grises.
                            </Text>
                        </View>
                        <View style={{ flex: 0.2 }}>
                            <ImageBackground
                                source={require('../../../../assets/bocina.png')}
                                style={styles.imageBocina}
                            ></ImageBackground>
                        </View>
                    </View>
                    <View style={styles.viewJuego}>
                        <View id='imgb&w' style={styles.ViewimgBW}>
                            <Image
                                source={require('../../../../assets/Actimg/orejaBN.png')}
                                style={styles.imagActivi}
                            ></Image>
                            <Image
                                source={require('../../../../assets/Actimg/narizBN.png')}
                                style={styles.imagActivi}
                            ></Image>
                            <Image
                                source={require('../../../../assets/Actimg/ojoBN.png')}
                                style={styles.imagActivi}
                            ></Image>
                            <Image
                                source={require('../../../../assets/Actimg/manoBN.png')}
                                style={styles.imagActivi}
                            ></Image>
                        </View>
                        <View id='imgColor' style={styles.ViewimgColor}>
                            <Image
                                source={require('../../../../assets/Actimg/manocolor.png')}
                                style={styles.imagActivi}
                            ></Image>
                            <Image
                                source={require('../../../../assets/Actimg/ojocolor.png')}
                                style={styles.imagActivi}
                            ></Image>
                            <Image
                                source={require('../../../../assets/Actimg/narizcolor.png')}
                                style={styles.imagActivi}
                            ></Image>
                            <Image
                                source={require('../../../../assets/Actimg/orejacolor.png')}
                                style={styles.imagActivi}
                            ></Image>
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
                        navigation.navigate('Actividad3A')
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
        color: '#32cd32',
        textAlign: 'left',
        textShadowColor: 'rgba(0, 0, 0, 0.2)',
        textShadowOffset: { width: 1, height: 2 },
        textShadowRadius: 10,
    },
    innerContainer: {
        //backgroundColor: 'gray',
        flex: 0.96,
        justifyContent: 'space-between',
        flexDirection: 'row',
        width: '90%',
    },
    contenedorActividad: {
        //flexDirection: 'row',
        flex: 0.78,
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        borderRadius: 30,
        alignContent: 'space-between',
        /* borderWidth: 2,
        borderColor: '#5f9ea0', */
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
    viewInstru2: {
        flex: 0.3,
        flexDirection: 'row',
        alignItems: 'center',
        //borderWidth: 1,
        marginLeft: 10,
    },
    viewJuego: {
        flex: 1,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignContent: 'space-around',
        //borderWidth: 1,
    },
    imageBocina: {
        width: 40,
        height: 40,
        resizeMode: 'contain',
        //borderWidth: 1,
    },
    imagActivi: {
        width: 60,
        height: 60,
        resizeMode: 'contain',
    },
    ViewimgBW: {
        flex: 1,
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignContent: 'space-around',
        margin: 40,
    },
    ViewimgColor: {
        flex: 1,
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignContent: 'space-around',
        borderLeftWidth: 1,
        borderColor: 'gray',
    },
})

export default Act2A
