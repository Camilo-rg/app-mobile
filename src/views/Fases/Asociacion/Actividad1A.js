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
    findNodeHandle,
} from 'react-native'
import * as ScreenOrientation from 'expo-screen-orientation'
import { useFonts } from 'expo-font'
import { BlurView } from 'expo-blur'
import * as Animatable from 'react-native-animatable'
import { setDropZoneValues } from '../../../utils/functions/setDropZonesValues'

const DragAndDropImage = ({ img, dropZone, type, onCorrectDrop }) => {
    const position = useRef(new Animated.ValueXY()).current
    const [isDroppedCorrectly, setIsDroppedCorrectly] = useState(false)

    const handleDrop = () => {
        if (!dropZone) return

        const { x: zoneX, y: zoneY, width: zoneWidth, height: zoneHeight } = dropZone
        const draggedX = position.x._value
        const draggedY = position.y._value

        // Verificar si cae en el área de la zona de destino y si es el tipo correcto
        const isInCorrectZone =
            draggedX >= zoneX &&
            draggedX <= zoneX + zoneWidth &&
            draggedY >= zoneY &&
            draggedY <= zoneY + zoneHeight

        console.log('Moviendo: ', type, isInCorrectZone)
        if (isInCorrectZone && type === 'ave') {
            console.log(`Imagen correctamente soltada en la zona de ${type}`)
            setIsDroppedCorrectly(true)
            onCorrectDrop(type)
            // Acción cuando es correcto (se queda en el cuadro)
            position.setOffset({
                x: dropZone.x - draggedX,
                y: dropZone.y - draggedY,
            })
            position.setValue({ x: 0, y: 0 })
        } else {
            console.log(`Imagen de tipo incorrecto en zona de ${type}`)
            // Acción cuando es incorrecto (reestablecer la posición)
            position.setValue({ x: 0, y: 0 })
        }
    }

    const panResponder = PanResponder.create({
        onStartShouldSetPanResponder: () => !isDroppedCorrectly,
        onPanResponderGrant: () => {
            if (!isDroppedCorrectly) {
                position.setOffset({
                    x: position.x._value,
                    y: position.y._value,
                })
                position.setValue({ x: 0, y: 0 })
            }
        },
        onPanResponderMove: Animated.event(
            [null, { dx: position.x, dy: position.y }],
            { useNativeDriver: false }
        ),
        onPanResponderRelease: () => {
            position.flattenOffset()
            handleDrop()
        },
    })

    return (
        <Animated.View
            key={img.id}
            style={[
                styles.imageContainer,
                {
                    transform: position.getTranslateTransform(),
                    // opacity: isDroppedCorrectly ? 1 : 0.6,
                },
            ]}
            {...panResponder.panHandlers}
        >
            <Image source={img} style={styles.image} />
        </Animated.View>
    )
}

const Act1A = ({ navigation }) => {
    const [level, setLevel] = useState(1)
    const [dropZones, setDropZones] = useState({})
    const [correctDrops, setCorrectDrops] = useState({})
    const dropZoneRefs = useRef({})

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

    const sampleImages = [
        {
            id: 1,
            src: require('../../../../assets/Actimg/Act2-Flamenco.png'),
            type: 'ave',
        },
        {
            id: 2,
            src: require('../../../../assets/Actimg/Act2-Cereza.png'),
            type: 'fruta',
        },
    ]

    const targetImages = [
        {
            id: 3,
            src: require('../../../../assets/Actimg/Act2-Guacamaya.png'),
            type: 'ave',
        },
        {
            id: 4,
            src: require('../../../../assets/Actimg/Act2-Fresa.png'),
            type: 'fruta',
        },
    ]

    const handleCorrectDrop = type => {
        setCorrectDrops(prev => ({
            ...prev,
            [type]: true,
        }))
    }

    // Verificar si dropZones tiene datos después de renderizar
    useEffect(() => {
        console.log('Estado de dropZones:', dropZones)
    }, [dropZones])

    const imageUrls = [
        require('../../../../assets/Actimg/Act2-Cereza.png'), //0
        require('../../../../assets/Actimg/Act2-Flamenco.png'), //1
        require('../../../../assets/Actimg/Act2-Fresa.png'), //2
        require('../../../../assets/Actimg/Act2-Guacamaya.png'), //3
        require('../../../../assets/Actimg/Act2-Mora.png'), //4
        require('../../../../assets/Actimg/Act2-Uva.png'),
        require('../../../../assets/Actimg/Act2-Pelicano.png'), //5
        require('../../../../assets/Actimg/Act2-Tucan.png'),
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
                                {targetImages.map(img => (
                                    <DragAndDropImage
                                        key={img.id}
                                        img={img.src}
                                        dropZone={dropZones[img.type]}
                                        type={img.type}
                                        onCorrectDrop={handleCorrectDrop}
                                    />
                                ))}
                            </View>
                        </View>
                    </View>

                    <View id='Contenedor derecho ->' style={styles.contenedorDer}>
                        {sampleImages.map(img => (
                            <View key={img.id} style={styles.sampleSlot}>
                                {/* <Text>{`Renderizando cuadro de tipo: ${img.type}`}</Text> */}
                                {/* Verificar si se renderiza */}
                                {/* Imagen de muestra */}
                                <Image source={img.src} style={styles.image} />
                                {/* Envolver dropZone en un contenedor adicional */}
                                <View
                                    ref={ref =>
                                        (dropZoneRefs.current[img.type] = ref)
                                    }
                                    style={styles.dropZoneContainer}
                                    onLayout={nativeEvent => {
                                        setDropZoneValues(
                                            nativeEvent,
                                            img.type,
                                            setDropZones
                                        )
                                    }}
                                >
                                    <View style={styles.dropZone}>
                                        {correctDrops[img.type] && (
                                            <Image
                                                source={
                                                    targetImages.find(
                                                        t => t.type === img.type
                                                    ).src
                                                }
                                                style={styles.image}
                                            />
                                        )}
                                    </View>
                                </View>
                            </View>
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
    },
    contenedorIzq: {
        flex: 1,
        borderWidth: 1,
    },
    contenedorDer: {
        flex: 0.5,
        alignItems: 'center',
        borderWidth: 1,
        flexWrap: 'wrap',
        alignContent: 'space-around',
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
        borderWidth: 1,
    },
    filaDeImagenes: {
        flexDirection: 'row',
        marginTop: 30,
    },
    imageContainer: {
        width: 100,
        height: 100,
        alignItems: 'center',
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
    sampleSlot: {
        alignItems: 'center',
        margin: 10,
        flexDirection: 'row',
    },
    dropZoneContainer: {
        backgroundColor: 'transparent',
        padding: 10,
    },
    dropZone: {
        width: 50,
        height: 50,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#b8860b',
        marginTop: 4,
        marginRight: 10,
    },
})

export default Act1A

{
    /* <View style={styles.containerChocoViews}>
                            <View style={styles.containerChoco}>
                                <Image
                                    source={require('../../../../assets/Actimg/Act2-Pollito.png')}
                                    style={styles.image}
                                ></Image>
                            </View>
                            <View style={styles.containerChoco}>
                                <Image
                                    source={require('../../../../assets/Actimg/Act2-Sandia.png')}
                                    style={styles.image}
                                ></Image>
                            </View>
                        </View> */
}

{
    /* <View style={styles.filaDeImagenes}>
                                {imageUrls.slice(4, 8).map((imageUrl, index) => (
                                    <DragAndDropImage
                                        key={index}
                                        imageUrl={imageUrl}
                                    />
                                ))}
                            </View> */
}

{
    /* <View style={styles.containerChocoViews}>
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
                        </View> */
}
