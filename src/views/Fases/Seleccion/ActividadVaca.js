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
    require('../../../../assets/Actimg/vaca.png'),
    require('../../../../assets/Actimg/cactus.png'),
    require('../../../../assets/Actimg/Act1-Naranja.png'),
    require('../../../../assets/Actimg/Act4-pajaroAmarillo.png'),
    require('../../../../assets/Actimg/hoja.png'),
    require('../../../../assets/Actimg/delfin.png'),
    require('../../../../assets/Actimg/rosa.png'),
    require('../../../../assets/Actimg/sol.png'),
    require('../../../../assets/Actimg/Act6-pez1.png'),
    require('../../../../assets/Actimg/Act6-gallo.png'),
    require('../../../../assets/Actimg/Act6-conejo.png'),
    // ... Add more img
]

const shuffleArray = array => {
    let shuffledArray = [...array]
    for (let i = shuffledArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]]
    }
    return shuffledArray
}

const Act1S = ({ navigation }) => {
    // Siguiente pantalla después de un delay
    /*useEffect(() => {
      const timer = setTimeout(() => {
        navigation.navigate('Actividad1A');
      }, 3000);
  
      return () => clearTimeout(timer); // Limpieza al salir de la pantalla
    }, [navigation]);*/

    const [shuffledImages, setShuffledImages] = useState([])

    const [fontsLoaded] = useFonts({
        Akaju: require('../../../../assets/fonts/Akaju.otf'),
        Ocean: require('../../../../assets/fonts/SuperOcean.ttf'),
    })

    if (!fontsLoaded) {
        return null
    }

    useEffect(() => {
        navigation.setOptions({
            headerShown: false,
        })
        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE)

        setShuffledImages(shuffleArray(imageUrls))

        /* return () => {
            ScreenOrientation.unlockAsync()
        } */
    }, [])

    const animaciones = {
        animation: 'rotate',
        duration: 3000,
        easing: 'linear',
        iterationCount: 'infinite',
    }

    //region PANTALLA
    return (
        <ImageBackground
            source={require('../../../../assets/Actfondos/wallpaper2.png')}
            style={styles.container}
        >
            <View style={{ marginLeft: 40, alignSelf: 'flex-start' }}>
                <Text style={styles.instructions1}>Actividad 1: ¡Te encontre!</Text>
            </View>
            <View style={styles.innerContainer}>
                <View id='Contenedor actividad' style={styles.contenedorActividad}>
                    <View style={styles.viewInstru2}>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.txtIntru2}>Encuentra la vaca</Text>
                        </View>
                        <View style={{ flex: 0.2 }}>
                            <ImageBackground
                                source={require('../../../../assets/bocina.png')}
                                style={styles.imageBocina}
                            ></ImageBackground>
                        </View>
                    </View>
                    <View
                        style={{
                            borderWidth: 2,
                            borderRadius: 30,
                            borderStyle: 'dashed',
                            borderColor: '#5f9ea0',
                            flex: 1,
                        }}
                    >
                        <View style={styles.styContenedorImg}>
                            {shuffledImages.slice(0, 21).map((imageUrl, index) => (
                                <Image
                                    key={index}
                                    source={imageUrl}
                                    style={styles.image}
                                />
                            ))}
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
                        navigation.navigate('Fases')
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
        color: '#ff7f50',
        textAlign: 'left',
        textShadowColor: 'rgba(0, 0, 0, 0.2)',
        textShadowOffset: { width: 1, height: 3 },
        textShadowRadius: 10,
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
    txtIntru2: {
        fontWeight: 'bold',
        alignSelf: 'center',
        fontSize: 20,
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
    imageBocina: {
        width: 40,
        height: 40,
        resizeMode: 'contain',
        marginStart: 10,
    },
    image: {
        width: 65,
        height: 65,
        resizeMode: 'contain',
        borderRadius: 10,
        borderWidth: 2,
        borderColor: '#ff7f50',
        margin: 10,
        //marginLeft: 20,
        //justifyContent: 'center',
        //alignContent: 'center',
    },
    styContenedorImg: {
        flex: 1,
        flexDirection: 'row',
        //justifyContent: 'center',
        flexWrap: 'wrap',
        //overflow: 'hidden',
    },
})

export default Act1S
