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

const Act5 = ({ navigation }) => {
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

    //region PANTALLA
    return (
        <ImageBackground
            source={require('../../../../assets/Actfondos/wallpaper3.png')}
            style={styles.container}
        >
            <View style={{ marginLeft: 40, alignSelf: 'flex-start' }}>
                <Text style={styles.instructions1}>Actividad 5: Encajando</Text>
            </View>
            <View style={styles.innerContainer}>
                <View id='Contenedor actividad' style={styles.contenedorActividad}>
                    <View id='imgb&w' style={styles.ViewimgBW}>
                        <Image
                            source={require('../../../../assets/Actimg/Act5-circuloBN.png')}
                            style={styles.imagActivi}
                        ></Image>
                        <Image
                            source={require('../../../../assets/Actimg/Act5-trianguloBN.png')}
                            style={styles.imagActivi}
                        ></Image>
                        <Image
                            source={require('../../../../assets/Actimg/Act5-ovaloBN.png')}
                            style={styles.imagActivi}
                        ></Image>
                        <Image
                            source={require('../../../../assets/Actimg/Act5-cuadradoBN.png')}
                            style={styles.imagActivi}
                        ></Image>
                        <Image
                            source={require('../../../../assets/Actimg/Act5-paralelogramoBN.png')}
                            style={styles.imagActivi}
                        ></Image>
                        <Image
                            source={require('../../../../assets/Actimg/Act5-romboBN.png')}
                            style={styles.imagActivi}
                        ></Image>
                        <Image
                            source={require('../../../../assets/Actimg/Act5-trapecioBN.png')}
                            style={styles.imagActivi}
                        ></Image>
                        <Image
                            source={require('../../../../assets/Actimg/Act5-rectanguloBN.png')}
                            style={styles.imagActivi}
                        ></Image>
                    </View>
                    <View id='imgColor' style={styles.ViewimgColor}>
                        <View style={styles.viewInstru2}>
                            <View style={{ flex: 0.2 }}>
                                <ImageBackground
                                    source={require('../../../../assets/bocina.png')}
                                    style={styles.imageBocina}
                                ></ImageBackground>
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={{ fontWeight: 'bold', fontSize: 18 }}>
                                    Junta las figuras correctas
                                </Text>
                            </View>
                        </View>
                        <View style={styles.viewJuego}>
                            <Image
                                source={require('../../../../assets/Actimg/Act5-triangulo.png')}
                                style={styles.imagActivi}
                            ></Image>
                            <Image
                                source={require('../../../../assets/Actimg/Act5-circulo.png')}
                                style={styles.imagActivi}
                            ></Image>
                            <Image
                                source={require('../../../../assets/Actimg/Act5-cuadrado.png')}
                                style={styles.imagActivi}
                            ></Image>
                            <Image
                                source={require('../../../../assets/Actimg/Act5-trapecio.png')}
                                style={styles.imagActivi}
                            ></Image>
                            <Image
                                source={require('../../../../assets/Actimg/Act5-rectangulo.png')}
                                style={styles.imagActivi}
                            ></Image>
                            <Image
                                source={require('../../../../assets/Actimg/Act5-ovalo.png')}
                                style={styles.imagActivi}
                            ></Image>
                            <Image
                                source={require('../../../../assets/Actimg/Act5-rombo.png')}
                                style={styles.imagActivi}
                            ></Image>
                            <Image
                                source={require('../../../../assets/Actimg/Act5-paralelogramo.png')}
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
                        navigation.navigate('Actividad6')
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
        flexDirection: 'row',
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
        flex: 0.2,
        flexDirection: 'row',
        alignItems: 'center',
    },
    viewJuego: {
        flex: 1,
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignContent: 'space-around',
        borderColor: 'blue',
    },
    imageBocina: {
        width: 40,
        height: 40,
        resizeMode: 'contain',
        marginLeft: 5,
    },
    imagActivi: {
        width: 80,
        height: 80,
        resizeMode: 'contain',
    },
    ViewimgBW: {
        flex: 1,
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignContent: 'space-around',
        borderRightWidth: 1,
        borderColor: 'gray',
    },
    ViewimgColor: {
        flex: 1,
    },
})

export default Act5
