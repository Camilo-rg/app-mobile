import React, { useRef, useState, useEffect } from 'react'
import { Svg, Path } from 'react-native-svg'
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
    Button,
} from 'react-native'
import { useFonts } from 'expo-font'
import * as ScreenOrientation from 'expo-screen-orientation'
import { BlurView } from 'expo-blur'
import * as Animatable from 'react-native-animatable'
import StarSegmented from '../../../component/estrella'
import LottieView from 'lottie-react-native'
import explo from '../../../component/Celebration.json'

const imageUrls = [
    require('../../../../assets/Actimg/CajaSala.png'), //0** estrella1
    require('../../../../assets/Actimg/CajaEmilio.png'), //1**estrella2
    require('../../../../assets/Actimg/CajaPapa.png'), //2**estrella3
    require('../../../../assets/Actimg/CajaBaño.png'), //3**estrella4
    require('../../../../assets/Actimg/CajaComedor.png'), //***/
    require('../../../../assets/Actimg/CajaAtico.png'), //3**
    require('../../../../assets/Actimg/CajaHabPapas.png'), //3**
    require('../../../../assets/Actimg/CajaJuguetes.png'), //3** estrella5
    require('../../../../assets/Actimg/CajaMama.png'), //3**
    require('../../../../assets/Actimg/CajaSotano.png'), //3** estrella6
    require('../../../../assets/Actimg/CajaCocina.png'), //3**
    require('../../../../assets/Actimg/CajaEscritorio.png'), //3**
    // ... Add more img
]

const imageCategories = {
    Sala: [
        {
            source: require('../../../../assets/Actimg/sala_obj1.png'),
            fragment: false,
        },
        {
            source: require('../../../../assets/Actimg/sala_obj2.png'),
            fragment: false,
        },
        {
            source: require('../../../../assets/Actimg/fragmentoBrazoIzquierdo.png'),
            fragment: true,
        },
    ],
    Emilio: [
        {
            source: require('../../../../assets/Actimg/emilio_obj1.png'),
            fragment: false,
        },
        {
            source: require('../../../../assets/Actimg/emilio_obj2.png'),
            fragment: false,
        },
        {
            source: require('../../../../assets/Actimg/fragmentoPiernaIzquierda.png'),
            fragment: true,
        },
    ],
    Papa: [
        {
            source: require('../../../../assets/Actimg/papa_obj1.png'),
            fragment: false,
        },
        {
            source: require('../../../../assets/Actimg/papa_obj2.png'),
            fragment: false,
        },
        {
            source: require('../../../../assets/Actimg/fragmentoCabeza.png'),
            fragment: true,
        },
    ],
    Bano: [
        {
            source: require('../../../../assets/Actimg/baño_obj1.png'),
            fragment: false,
        },
        {
            source: require('../../../../assets/Actimg/baño_obj2.png'),
            fragment: false,
        },
        {
            source: require('../../../../assets/Actimg/fragmentoBrazoDerecho.png'),
            fragment: true,
        },
    ],
    Juguetes: [
        {
            source: require('../../../../assets/Actimg/juguetes_obj1.png'),
            fragment: false,
        },
        {
            source: require('../../../../assets/Actimg/juguetes_obj2.png'),
            fragment: false,
        },
        {
            source: require('../../../../assets/Actimg/fragmentoPiernaDerecha.png'),
            fragment: true,
        },
    ],
    Sotano: [
        {
            source: require('../../../../assets/Actimg/sotano_obj1.png'),
            fragment: false,
        },
        {
            source: require('../../../../assets/Actimg/sotano_obj2.png'),
            fragment: false,
        },
        {
            source: require('../../../../assets/Actimg/fragmentoCuerpo.png'),
            fragment: true,
        },
    ],
    Atico: [
        {
            source: require('../../../../assets/Actimg/atico_obj1.png'),
            fragment: false,
        },
        {
            source: require('../../../../assets/Actimg/atico_obj2.png'),
            fragment: false,
        },
        {
            source: require('../../../../assets/Actimg/atico_obj2.png'),
            fragment: false,
        },
    ],
    Cocina: [
        {
            source: require('../../../../assets/Actimg/cocina_obj1.png'),
            fragment: false,
        },
        {
            source: require('../../../../assets/Actimg/cocina_obj2.png'),
            fragment: false,
        },
        {
            source: require('../../../../assets/Actimg/cocina_obj3.png'),
            fragment: false,
        },
    ],
    Comedor: [
        {
            source: require('../../../../assets/Actimg/comedor_obj1.png'),
            fragment: false,
        },
        {
            source: require('../../../../assets/Actimg/comedor_obj2.png'),
            fragment: false,
        },
        {
            source: require('../../../../assets/Actimg/comedor_obj3.png'),
            fragment: false,
        },
    ],
    Escritorio: [
        {
            source: require('../../../../assets/Actimg/escri_obj1.png'),
            fragment: false,
        },
        {
            source: require('../../../../assets/Actimg/escri_obj2.png'),
            fragment: false,
        },
        {
            source: require('../../../../assets/Actimg/escri_obj3.png'),
            fragment: false,
        },
    ],
    Habpapas: [
        {
            source: require('../../../../assets/Actimg/habpapas_obj1.png'),
            fragment: false,
        },
        {
            source: require('../../../../assets/Actimg/habpapas_obj2.png'),
            fragment: false,
        },
        {
            source: require('../../../../assets/Actimg/habpapas_obj3.png'),
            fragment: false,
        },
    ],
    Mama: [
        {
            source: require('../../../../assets/Actimg/mama_obj1.png'),
            fragment: false,
        },
        {
            source: require('../../../../assets/Actimg/mama_obj2.png'),
            fragment: false,
        },
        {
            source: require('../../../../assets/Actimg/mama_obj3.png'),
            fragment: false,
        },
    ],

    // Agregar el resto de las categorías de manera similar...
}

const shuffleArray = array => {
    let shuffledArray = [...array]
    for (let i = shuffledArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]]
    }
    return shuffledArray
}

const Act5A = ({ navigation }) => {
    // Siguiente pantalla después de un delay
    /*useEffect(() => {
      const timer = setTimeout(() => {
        navigation.navigate('Actividad1A');
      }, 3000);
  
      return () => clearTimeout(timer); // Limpieza al salir de la pantalla
    }, [navigation]);*/

    const [shuffledImages, setShuffledImages] = useState([])
    const [foundFragments, setFoundFragments] = useState([])
    const [remainingImages, setRemainingImages] = useState([])
    const [selectedImage, setSelectedImage] = useState([])
    const [level, setLevel] = useState(1)
    const [imagesToShow, setImagesToShow] = useState(3)
    const [additionalImages, setAdditionalImages] = useState([])
    const [highlightedFragment, setHighlightedFragment] = useState(null)
    const [showCelebration, setShowCelebration] = useState(false)

    useEffect(() => {
        navigation.setOptions({
            headerShown: false,
        })
        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE)

        const shuffled = shuffleArray(imageUrls) // Asumiendo que tienes una lista de imageUrls
        setShuffledImages(shuffled.slice(0, 12)) // Solo tomamos las primeras 12
        setRemainingImages(shuffled.slice(0, imagesToShow)) // Inicialmente, solo se muestran 3 imágenes en el nivel 1

        return () => {
            ScreenOrientation.unlockAsync() // Desbloquear orientación al salir
        }
    }, [imagesToShow])

    const [fontsLoaded] = useFonts({
        Akaju: require('../../../../assets/fonts/Akaju.otf'),
        Ocean: require('../../../../assets/fonts/SuperOcean.ttf'),
    })

    if (!fontsLoaded) {
        return null
    }

    const obtenerCategoria = selectedImage => {
        switch (selectedImage) {
            case require('../../../../assets/Actimg/CajaSala.png'):
                return 'Sala'
            case require('../../../../assets/Actimg/CajaEmilio.png'):
                return 'Emilio'
            case require('../../../../assets/Actimg/CajaPapa.png'):
                return 'Papa'
            case require('../../../../assets/Actimg/CajaBaño.png'):
                return 'Bano'
            case require('../../../../assets/Actimg/CajaJuguetes.png'):
                return 'Juguetes'
            case require('../../../../assets/Actimg/CajaSotano.png'):
                return 'Sotano'
            case require('../../../../assets/Actimg/CajaAtico.png'):
                return 'Atico'
            case require('../../../../assets/Actimg/CajaCocina.png'):
                return 'Cocina'
            case require('../../../../assets/Actimg/CajaComedor.png'):
                return 'Comedor'
            case require('../../../../assets/Actimg/CajaEscritorio.png'):
                return 'Escritorio'
            case require('../../../../assets/Actimg/CajaHabPapas.png'):
                return 'Habpapas'
            case require('../../../../assets/Actimg/CajaMama.png'):
                return 'Mama'
            // Agregar más casos según las categorías...
            default:
                return null
        }
    }

    const handleImagePress = index => {
        const selected = remainingImages[index]
        setSelectedImage(selected)

        const category = obtenerCategoria(selected)
        if (category) {
            const categoryImages = imageCategories[category]
            const shuffledImages = shuffleArray(categoryImages)
            setAdditionalImages(shuffledImages.slice(0, 3)) // Mostrar 3 imágenes específicas de la categoría
        }

        /* const additional = shuffleArray(imageUrls).slice(0, 3)
        setAdditionalImages(additional) */

        const updatedImages = remainingImages.filter((_, i) => i !== index)
        setRemainingImages(updatedImages)

        if (updatedImages.length === 0) {
            advanceLevel() // Avanza al siguiente nivel
        }
    }

    const handleAdditionalImagePress = image => {
        if (image.fragment) {
            const fragmentName = obtenerFragmento(image.source)
            setFoundFragments(prev => [...prev, fragmentName])
        } else {
            console.log('Fragmento incorrecto')
        }
    }

    const obtenerFragmento = imageSource => {
        switch (imageSource) {
            case require('../../../../assets/Actimg/fragmentoCabeza.png'):
                return 'head'
            case require('../../../../assets/Actimg/fragmentoBrazoIzquierdo.png'):
                return 'left-arm'
            case require('../../../../assets/Actimg/fragmentoBrazoDerecho.png'):
                return 'right-arm'
            case require('../../../../assets/Actimg/fragmentoCuerpo.png'):
                return 'body'
            case require('../../../../assets/Actimg/fragmentoPiernaIzquierda.png'):
                return 'left-leg'
            case require('../../../../assets/Actimg/fragmentoPiernaDerecha.png'):
                return 'right-leg'
            default:
                return null
        }
    }

    const advanceLevel = () => {
        if (level === 1) {
            setLevel(2) // Cambiar a nivel 2
            setImagesToShow(6) // Mostrar 6 imágenes en el siguiente nivel
        } else if (level === 2) {
            setLevel(3) // Cambiar a nivel 3
            setImagesToShow(12) // Mostrar 12 imágenes en el nivel final
        } else {
            // Si ya ha completado el nivel 3, el juego ha terminado
            console.log('¡Felicidades! Has completado todos los niveles.')
            setShowCelebration(true)
        }
    }

    const animaciones = {
        animation: 'rotate',
        duration: 3000,
        easing: 'linear',
        iterationCount: 'infinite',
    }

    /*  const addFragment = fragment => {
        setFoundFragments([...foundFragments, fragment])
    } */

    //region PANTALLA
    return (
        <ImageBackground
            source={require('../../../../assets/Actfondos/wallpaper3.png')}
            style={styles.container}
        >
            <View style={{ marginLeft: 40, alignSelf: 'flex-start' }}>
                <Text style={styles.instructions1}>
                    Actividad 5: La estrella de Navidad
                </Text>
            </View>
            <View style={styles.innerContainer}>
                <View id='Contenedor actividad' style={styles.contenedorActividad}>
                    <View id='izquierdo' style={{ flex: 1 }}>
                        <View style={styles.viewInstru2}>
                            <View style={{ flex: 0.2, marginTop: 10 }}>
                                <ImageBackground
                                    source={require('../../../../assets/bocina.png')}
                                    style={styles.imageBocina}
                                ></ImageBackground>
                            </View>
                            <View style={{ borderWidth: 1, flex: 1 }}>
                                <Text style={{ fontWeight: 'bold' }}>
                                    Tendrás que buscar en las cajas de trasteo los 5
                                    fragmentos de la estrella.
                                </Text>
                            </View>
                        </View>
                        <View
                            style={{
                                flex: 1,
                                //borderWidth: 1,
                                flexDirection: 'row',
                            }}
                        >
                            <View
                                style={{
                                    flex: 1,
                                    //borderWidth: 1,
                                    flexWrap: 'wrap',
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                }}
                            >
                                {remainingImages.map((imageUrl, index) => (
                                    <TouchableOpacity
                                        key={index}
                                        onPress={() => handleImagePress(index)}
                                        style={styles.imageContainer}
                                    >
                                        <Image
                                            source={imageUrl}
                                            style={styles.image}
                                        />
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>
                    </View>
                    <View
                        id='derecho '
                        style={{
                            flex: 0.5,
                        }}
                    >
                        <View id='imgseleccion' style={{ flex: 1 }}>
                            {selectedImage ? (
                                <>
                                    <Image
                                        source={selectedImage}
                                        style={{
                                            width: '40%',
                                            height: '40%',
                                            margin: '5%',
                                        }}
                                    />
                                    <View
                                        style={{
                                            flexDirection: 'row',
                                            justifyContent: 'space-around',
                                            marginTop: 10,
                                        }}
                                    >
                                        {additionalImages.map((img, idx) => (
                                            <TouchableOpacity
                                                key={idx}
                                                onPress={() =>
                                                    handleAdditionalImagePress(img)
                                                }
                                            >
                                                <Image
                                                    source={img.source}
                                                    style={{
                                                        width: 50,
                                                        height: 50,
                                                        resizeMode: 'contain',
                                                    }}
                                                />
                                            </TouchableOpacity>
                                        ))}
                                    </View>
                                </>
                            ) : (
                                <Text>No se han seleccionado imágenes.</Text>
                            )}
                        </View>
                        <View
                            style={{
                                //borderWidth: 1,
                                flex: 0.8,
                                justifyContent: 'center',
                                alignItems: 'center',
                            }}
                        >
                            <StarSegmented foundFragments={foundFragments} />
                            {/* {
                                <Button
                                    title='Encontrar fragmento'
                                    onPress={() => addFragment('head')}
                                />
                            } */}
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
                {/* <TouchableOpacity
                    style={styles.cajaBoton}
                    onPress={() => {
                        navigation.navigate('Fases')
                    }}
                >
                    <Text style={styles.TextoBoton}>--►</Text>
                </TouchableOpacity> */}
            </View>

            {showCelebration && (
                <View style={styles.celebrationContainer}>
                    <TouchableOpacity
                        style={StyleSheet.absoluteFill}
                        onPress={() => navigation.navigate('Fases')}
                    >
                        <BlurView intensity={100} style={StyleSheet.absoluteFill}>
                            <LottieView
                                source={explo}
                                autoPlay
                                loop
                                style={{ width: 500, height: 350, left: '10%' }}
                            />
                            <Animatable.Text
                                animation='bounceIn'
                                duration={3000}
                                style={styles.floatingText}
                            >
                                ¡Felicidades Lo lograste!
                            </Animatable.Text>
                        </BlurView>
                    </TouchableOpacity>
                </View>
            )}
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
        color: '#da70d6',
        textAlign: 'left',
    },
    viewInstru2: {
        //borderWidth: 1,
        flex: 0.15,
        flexDirection: 'row',
        marginTop: 5,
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
        overflow: 'hidden',
        //alignContent: 'space-between',
        /* borderStyle: 'dashed',
        borderWidth: 2,
        borderColor: '#5f9ea0', */
    },
    imageBocina: {
        width: 30,
        height: 30,
        resizeMode: 'contain',
        marginStart: 10,
    },
    image: {
        width: '70%',
        height: '70%',
        //aspectRatio: 1,
        resizeMode: 'contain',
        //marginBottom: 10, // Espacio entre filas
        //marginHorizontal: '2.5%',
        /* borderRadius: 10,
        borderWidth: 2,
        borderColor: '#ff7f50',
        margin: 10, */
        //marginLeft: 20,
        //justifyContent: 'center',
        //alignContent: 'center',
    },
    imageContainer: {
        width: '24%', // Ajusta el ancho del contenedor de la imagen
        margin: '0.5%', // Agrega márgenes entre las imágenes
        aspectRatio: 1,
        marginLeft: '3%',
        alignItems: 'center',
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
    mante: {
        width: '100%',
        height: '100%',
        resizeMode: 'stretch',
        //borderRadius: 63,
        //borderWidth: 4,
        //borderColor: 'white',
        //marginBottom: 5,
    },
    celebrationContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10, // Asegurarse de que se muestre por encima de otros elementos
    },
    floatingText: {
        fontSize: 30,
        fontWeight: 'bold',
        color: 'black',
        textAlign: 'center',
        position: 'absolute', // Asegura que el texto se posicione sobre la animación
        top: '50%', // Ajusta según lo necesites
        left: '25%', // Centra horizontalmente
        transform: [{ translateX: -40 }], // Ajusta para centrar el texto con un valor de desplazamiento
        zIndex: 10,
    },
})

export default Act5A
