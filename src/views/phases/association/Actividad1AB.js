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
    useAnimatedGestureHandler,
    useSharedValue,
    useAnimatedStyle,
} from 'react-native'
import * as ScreenOrientation from 'expo-screen-orientation'
import { useFonts } from 'expo-font'
import { BlurView } from 'expo-blur'
import * as Animatable from 'react-native-animatable'

const DragAndDropImage = ({ img, dropZone, type, onCorrectDrop }) => {
    const position = useRef(new Animated.ValueXY()).current
    const imageRef = useRef(null)
    const [isDroppedCorrectly, setIsDroppedCorrectly] = useState(false)

    /* useEffect(() => {
        console.log('DropZone en DragAndDropImage actualizado:', dropZone)
    }, [dropZone]) */

    const handleDrop = isInCorrectZone => {
        console.log('Ejecutando handleDrop con isInCorrectZone:', isInCorrectZone)
        if (isInCorrectZone && dropZone && dropZone.type === type) {
            console.log(`Imagen correctamente soltada en la zona de ${type}`)

            if (!isDroppedCorrectly) {
                setIsDroppedCorrectly(true)
                onCorrectDrop(type)

                // Fijar la posición de la imagen en el cuadro correcto
                Animated.spring(position, {
                    toValue: {
                        x: dropZone.x - position.x._value,
                        y: dropZone.y - position.y._value,
                    },
                    useNativeDriver: false,
                }).start(() => {
                    console.log('Imagen fijada en cuadro correspondiente')
                    position.setOffset({
                        x: dropZone.x - position.x._value,
                        y: dropZone.y - position.y._value,
                    })
                    position.setValue({ x: 0, y: 0 })
                })
            }
        } else {
            console.log(`Imagen soltada fuera del cuadro de destino para ${type}`)
            // Resetear posición de la imagen con animación
            Animated.spring(position, {
                toValue: { x: 0, y: 0 },
                useNativeDriver: false,
            }).start()
        }
    }

    const panResponder = PanResponder.create({
        onStartShouldSetPanResponder: () => !isDroppedCorrectly,
        onPanResponderGrant: () => {
            console.log('Inicia Arrastre')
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
            console.log('Finaliza arrastre')

            if (!dropZone) {
                console.log('No se ha definido dropZone al soltar.')
                Animated.spring(position, {
                    toValue: { x: 0, y: 0 },
                    useNativeDriver: false,
                }).start()
                return
            }

            if (imageRef.current && containerRef.current) {
                imageRef.current.measure((_, __, ___, ____, px, py) => {
                    containerRef.current.measure(
                        (
                            containerX,
                            containerY,
                            _,
                            __,
                            containerAbsX,
                            containerAbsY
                        ) => {
                            const adjustedDraggedX = px + containerAbsX
                            const adjustedDraggedY = py + containerAbsY

                            console.log(
                                `Posición absoluta ajustada de la imagen arrastrada - x: ${adjustedDraggedX}, y: ${adjustedDraggedY}`
                            )
                            console.log(
                                `Drop Zone ajustada - x: ${dropZone.x}, y: ${dropZone.y}, width: ${dropZone.width}, height: ${dropZone.height}`
                            )

                            const isInCorrectZone =
                                adjustedDraggedX >= dropZone.x &&
                                adjustedDraggedX <= dropZone.x + dropZone.width &&
                                adjustedDraggedY >= dropZone.y &&
                                adjustedDraggedY <= dropZone.y + dropZone.height

                            console.log(`isInCorrectZone: ${isInCorrectZone}`)
                            handleDrop(isInCorrectZone)
                        }
                    )
                })
            } else {
                console.log('imageRef o containerRef no están asignados.')
                Animated.spring(position, {
                    toValue: { x: 0, y: 0 },
                    useNativeDriver: false,
                }).start()
            }
        },
    })

    return (
        <Animated.View
            ref={imageRef}
            style={[
                styles.imageContainer,
                {
                    transform: position.getTranslateTransform(),
                },
            ]}
            {...panResponder.panHandlers}
        >
            <Image source={img} style={styles.image} />
        </Animated.View>
    )
}

const Act1A = ({ navigation }) => {
    const containerRef = useRef(null)
    const [level, setLevel] = useState(1)
    const [dropZones, setDropZones] = useState({})
    const [correctDrops, setCorrectDrops] = useState({})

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

    const onDropZoneLayout = (event, type) => {
        const { x, y, width, height } = event.nativeEvent.layout

        if (containerRef.current) {
            containerRef.current.measure(
                (containerX, containerY, _, __, containerAbsX, containerAbsY) => {
                    const adjustedX = x + containerAbsX
                    const adjustedY = y + containerAbsY

                    console.log(
                        `Drop Zone for ${type} - absolute position adjusted`,
                        { adjustedX, adjustedY, width, height }
                    )

                    setDropZones(prev => ({
                        ...prev,
                        [type]: { x: adjustedX, y: adjustedY, width, height, type },
                    }))
                }
            )
        } else {
            console.log('containerRef no está asignado.')
        }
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
                                {targetImages.map(img =>
                                    dropZones[img.type] ? (
                                        <DragAndDropImage
                                            key={img.id}
                                            img={img.src}
                                            dropZone={dropZones[img.type]}
                                            type={img.type}
                                            onCorrectDrop={handleCorrectDrop}
                                        />
                                    ) : (
                                        <Text key={img.id}>
                                            Cargando zona para {img.type}...
                                        </Text>
                                    )
                                )}
                            </View>
                        </View>
                    </View>

                    <View id='Contenedor derecho ->' style={styles.contenedorDer}>
                        {sampleImages.map(img => (
                            <View ref={containerRef} style={{ flex: 1 }}>
                                <View key={img.id} style={styles.sampleSlot}>
                                    {/* Imagen de muestra */}
                                    <Image source={img.src} style={styles.image} />
                                    {/* Envolver dropZone en un contenedor adicional */}
                                    <View
                                        onLayout={event =>
                                            onDropZoneLayout(event, img.type)
                                        }
                                        style={styles.dropZoneContainer}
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
