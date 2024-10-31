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

const Act3A = ({ navigation }) => {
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

    const imageUrls2 = [
        require('../../../../assets/ActImg/ojocolor.png'), //0
        require('../../../../assets/ActImg/cara1.png'), //1
        require('../../../../assets/ActImg/lugar1.png'), //2
        require('../../../../assets/ActImg/1.png'), //3
        require('../../../../assets/ActImg/vehiculo2.png'), //4
        // ... Add more img
    ]

    const imageUrls = [
        require('../../../../assets/ActImg/manocolor.png'),
        require('../../../../assets/ActImg/2.png'),
        require('../../../../assets/ActImg/cara2.png'),
        require('../../../../assets/ActImg/lugar2.png'),
        require('../../../../assets/ActImg/vehiculo1.png'),
        require('../../../../assets/ActImg/orejacolor.png'),
        require('../../../../assets/ActImg/3.png'),
        require('../../../../assets/ActImg/bocacolor.png'),
        require('../../../../assets/ActImg/cara3.png'),
        require('../../../../assets/ActImg/lugar3.png'),
        require('../../../../assets/ActImg/4.png'),
        require('../../../../assets/ActImg/lugar4.png'),
        require('../../../../assets/ActImg/vehiculo4.png'),
        require('../../../../assets/ActImg/cara4.png'),
        require('../../../../assets/ActImg/narizcolor.png'),
        require('../../../../assets/ActImg/vehiculo3.png'),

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
                    Actividad 3: Juntando correspondencias
                </Text>
            </View>
            <View style={styles.innerContainer}>
                <View id='Contenedor actividad' style={styles.contenedorActividad}>
                    <View id='izquierdo' style={{ flex: 0.6 }}>
                        <View style={styles.viewInstru2}>
                            <ImageBackground
                                source={require('../../../../assets/bocina.png')}
                                style={styles.imageBocina}
                            ></ImageBackground>
                            <Text style={{ borderWidth: 1, width: '80%' }}>
                                Tienes que arrastrar las imagenes sueltas a la
                                categoria que correspondan
                                {''}
                            </Text>
                            {/* <Text>TEXTO 2{''}</Text> */}
                        </View>

                        <View
                            style={{
                                flex: 1,
                                borderWidth: 2,
                                //backgroundColor: 'green',
                                marginHorizontal: 10,
                                marginVertical: 10,
                                justifyContent: 'center',
                            }}
                        >
                            <View id='img1' style={styles.styContenedorImg}>
                                {imageUrls2.slice(0, 2).map((imageUrl, index) => (
                                    <Image
                                        key={index}
                                        source={imageUrl}
                                        style={styles.image}
                                    />
                                ))}
                            </View>
                            <View id='img2' style={styles.styContenedorImg}>
                                {imageUrls2.slice(2, 5).map((imageUrl, index) => (
                                    <Image
                                        key={index}
                                        source={imageUrl}
                                        style={styles.image}
                                    />
                                ))}
                            </View>
                        </View>
                    </View>

                    <View id='derecho' style={{ flex: 1 }}>
                        <View
                            style={{
                                flex: 1,
                                //backgroundColor: 'rgba(255, 120, 255, 0.5)',
                            }}
                        >
                            <View id='img2' style={styles.styContenedorImg2}>
                                {imageUrls.slice(0, 16).map((imageUrl, index) => (
                                    <Image
                                        key={index}
                                        source={imageUrl}
                                        style={styles.image2}
                                    />
                                ))}
                            </View>
                        </View>
                    </View>
                </View>

                <BlurView intensity={150} style={styles.blurPuntaje}>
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
                        navigation.navigate('Actividad4A')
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
        color: '#52AF26',
        textAlign: 'left',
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
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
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
        flex: 0.3,
        flexDirection: 'row',
        //backgroundColor: 'red',
        alignItems: 'center',
        marginLeft: 10,
        //borderWidth: 2,
        //justifyContent: 'space-between',
    },
    imageBocina: {
        width: 30,
        height: 30,
        resizeMode: 'contain',
        marginEnd: 5,
        //marginTop: 4,
        //justifyContent: 'center',
        //alignItems: 'center',
    },
    image: {
        width: 60,
        height: 60,
        resizeMode: 'contain',
        //borderRadius: 8,
        //borderWidth: 2,
        //borderColor: '#b8860b',
        //marginTop: 50,
        //marginLeft: 15,
        //justifyContent: 'center',
        //alignContent: 'center',
    },
    image2: {
        width: 60,
        height: 60,
        resizeMode: 'contain',
        marginTop: 20,
        marginLeft: 15,
    },
    styContenedorImg: {
        flexDirection: 'row',
        justifyContent: 'center',
        flexWrap: 'wrap',
    },
    styContenedorImg2: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        width: '86%',
    },
})

export default Act3A
