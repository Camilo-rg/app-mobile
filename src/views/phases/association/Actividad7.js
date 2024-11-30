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
    ScrollView,
} from 'react-native'
import { useFonts } from 'expo-font'
import * as ScreenOrientation from 'expo-screen-orientation'
import { BlurView } from 'expo-blur'
import * as Animatable from 'react-native-animatable'
import LiquidAnimation from '../LiquidAnimation'

const Act7 = ({ navigation }) => {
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

    Animatable.initializeRegistryWithDefinitions({
        wave: {
            0: {
                transform: [{ translateY: 0 }, { rotate: '0deg' }],
            },
            0.5: {
                transform: [{ translateY: -10 }, { rotate: '5deg' }],
            },
            1: {
                transform: [{ translateY: 0 }, { rotate: '0deg' }],
            },
        },
    })

    const imageUrls = [
        require('../../../../assets/Actimg/Act2-Cereza.png'), //0
        require('../../../../assets/Actimg/Act2-Flamenco.png'), //1
        require('../../../../assets/Actimg/Act2-Fresa.png'), //2
        require('../../../../assets/Actimg/libro.png'), //3
        require('../../../../assets/Actimg/Act7-tomate.png'), //4
        require('../../../../assets/Actimg/cocodrilo.png'), //5
        require('../../../../assets/Actimg/lapiz.png'),
        require('../../../../assets/Actimg/arandano.png'),
        require('../../../../assets/Actimg/Act2-Pollito.png'),
        require('../../../../assets/Actimg/Act2-Sandia.png'),
        require('../../../../assets/Actimg/estrella.png'),
        require('../../../../assets/Actimg/cactus.png'),
        require('../../../../assets/Actimg/Act1-Naranja.png'),
        require('../../../../assets/Actimg/Act4-pajaroAmarillo.png'),
        require('../../../../assets/Actimg/hoja.png'),
        require('../../../../assets/Actimg/delfin.png'),
        require('../../../../assets/Actimg/rosa.png'),
        require('../../../../assets/Actimg/sol.png'),
        // ... Add more img
    ]

    //region PANTALLA
    return (
        <ImageBackground
            source={require('../../../../assets/Actfondos/wallpaper3.png')}
            style={styles.container}
        >
            <View style={{ marginLeft: 40, alignSelf: 'flex-start' }}>
                <Text style={styles.instructions1}>
                    Actividad 7: Completando el arcoíris
                </Text>
            </View>
            <View style={styles.innerContainer}>
                <View style={styles.contenedorActividad}>
                    <View style={styles.viewInstru2}>
                        <View style={{ flex: 1 }}>
                            <Text style={{ fontWeight: 'bold' }}>
                                Arrastra las figuras que corresponden a cada color
                                para que la barra se llene y completes el arcoiris.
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
                        <ScrollView style={{ flex: 1 }}>
                            <View style={styles.styContenedorImg}>
                                {imageUrls.slice(0, 18).map((imageUrl, index) => (
                                    <Image
                                        key={index}
                                        source={imageUrl}
                                        style={styles.image}
                                    />
                                ))}
                            </View>
                        </ScrollView>
                        <View
                            style={{
                                flex: 1,
                                flexDirection: 'row',
                                marginBottom: '5%',
                            }}
                        >
                            <View id='rojo' style={styles.viewColors}>
                                <LiquidAnimation color='red' />
                            </View>
                            <View id='azul' style={styles.viewColors}>
                                <LiquidAnimation color='blue' />
                            </View>
                            <View id='verde' style={styles.viewColors}>
                                <LiquidAnimation color='green' />
                            </View>
                            <View id='amarillo' style={styles.viewColors}>
                                <LiquidAnimation color='yellow' />
                            </View>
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
                        navigation.navigate('Actividad8')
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
        color: '#4682b4',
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
    viewInstru2: {
        flex: 0.2,
        flexDirection: 'row',
        //backgroundColor: 'red',
        alignItems: 'center',
        marginLeft: 10,
        //borderWidth: 2,
        //borderColor: 'red',
        //justifyContent: 'space-between',
    },
    viewJuego: {
        flex: 1,
        flexDirection: 'row',
        //backgroundColor: 'red',
        //alignItems: 'center',
        //marginLeft: 10,
        /* borderWidth: 2,
        borderColor: 'blue', */
    },
    imageBocina: {
        width: 40,
        height: 40,
        resizeMode: 'contain',
        marginStart: 10,
    },
    image: {
        width: 50,
        height: 50,
        resizeMode: 'contain',
        //borderRadius: 8,
        //borderWidth: 2,
        //borderColor: '#b8860b',
        marginTop: 30,
        //marginLeft: 20,
        //justifyContent: 'center',
        //alignContent: 'center',
    },
    styContenedorImg: {
        flex: 1,
        flexDirection: 'row',
        //justifyContent: 'center',
        flexWrap: 'wrap',
    },
    viewColors: {
        borderWidth: 1,
        borderColor: 'gray',
        flex: 1,
        overflow: 'hidden',
    },
})

export default Act7
