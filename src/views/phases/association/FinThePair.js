import React, { useRef, useState, useEffect } from 'react'
import {
    View,
    StyleSheet,
    Image,
    Text,
    ImageBackground,
    TouchableOpacity,
    Animated,
    PanResponder,
} from 'react-native'
import * as ScreenOrientation from 'expo-screen-orientation'
import { useFonts } from 'expo-font'
import { BlurView } from 'expo-blur'
import * as Animatable from 'react-native-animatable'
import { PanGestureHandler } from 'react-native-gesture-handler'

const DragAndDropImage = ({ img, onDrop, isActive, initialPosition }) => {
    const position = useRef(new Animated.ValueXY(initialPosition)).current
    const [dragging, setDragging] = useState(false)

    const panResponder = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => isActive,
            onPanResponderGrant: () => {
                if (isActive) {
                    setDragging(true)
                    position.setOffset({
                        x: position.x._value,
                        y: position.y._value,
                    })
                }
                position.setValue({ x: 0, y: 0 })
            },
            onPanResponderMove: Animated.event(
                [
                    null,
                    {
                        dx: position.x,
                        dy: position.y,
                    },
                ],
                { useNativeDriver: false }
            ),
            onPanResponderRelease: (event, gestureState) => {
                if (isActive) {
                    setDragging(false)
                    position.flattenOffset()

                    const absoluteX = event.nativeEvent.pageX
                    const absoluteY = event.nativeEvent.pageY
                    const dropPosition = { x: absoluteX, y: absoluteY }

                    const isCorrect = onDrop(dropPosition, img)

                    if (!isCorrect) {
                        //resetea posicion
                        Animated.spring(position, {
                            toValue: initialPosition,
                            useNativeDriver: false,
                        }).start()
                    }
                }
            },
        })
    ).current

    /* style={[
        styles.imageContainer,
        {
            transform: position.getTranslateTransform(),
            opacity: dragging ? 0.5 : 3,
        },
    ]} */
    return (
        <Animated.View
            {...(isActive ? panResponder.panHandlers : {})}
            style={[
                position.getLayout(),
                styles.imageContainer,
                !isActive && styles.disabled,
            ]}
        >
            <Image
                style={styles.image}
                source={img.src}
                /* {...panResponder.panHandlers} */
            />
        </Animated.View>
    )
}

const FinThePair = ({ navigation }) => {
    const [dropZones, setDropZones] = useState([])
    const [droppedItems, setDroppedItems] = useState({})

    useEffect(() => {
        navigation.setOptions({
            headerShown: false,
        })
        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE)

        return () => {
            ScreenOrientation.unlockAsync()
        }
    }, [])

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

    const dragImages = [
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

    const dropZonesRef = useRef([])

    const handleDrop = (draggedItem, dropPosition) => {
        console.log('Inicio handleDrop')
        console.log('dropPosition:', dropPosition)

        let isCorrectDrop = false

        dropZones.forEach(zone => {
            const { x, y, width, height, id, type } = zone

            // Verifica si la posición del drop está dentro de la zona
            if (
                dropPosition.x >= x &&
                dropPosition.x <= x + width &&
                dropPosition.y >= y &&
                dropPosition.y <= y + height
            ) {
                console.log(
                    `dropPosition dentro de los límites de la zona con id ${id}`
                )
                // Verifica si los tipos coinciden
                if (draggedItem.type === type) {
                    console.log('Entrando a validacion de Type Correcto')
                    setDroppedItems(prev => ({
                        ...prev,
                        [id]: draggedItem,
                    }))
                    isCorrectDrop = True
                } else {
                    console.log('Tipo incorrecto')
                }
            }
        })
        return isCorrectDrop
    }

    const dropZonesRefs = useRef({})
    const onDropZoneLayout = (event, img) => {
        const node = event.target

        node.measure((fx, fy, width, height, px, py) => {
            console.log('Medida Absoluta de Zona:', { px, py, width, height })

            dropZonesRef.current = [
                ...dropZonesRef.current.filter(dz => dz.id !== img.id),
                { id: img.id, type: img.type, x: px, y: py, width, height },
            ]
        })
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
                                {dragImages.map((img, index) => (
                                    <DragAndDropImage
                                        key={index}
                                        img={img}
                                        onDrop={handleDrop}
                                    />
                                ))}
                            </View>
                        </View>
                    </View>

                    <View id='Contenedor derecho ->' style={styles.contenedorDer}>
                        {sampleImages.map((img, index) => (
                            <View
                                key={img.id}
                                style={styles.dropZoneContainer}
                                ref={node => (dropZonesRefs.current[img.id] = node)}
                                onLayout={event => onDropZoneLayout(event, img)}
                            >
                                <Image source={img.src} style={styles.image} />
                                <View style={styles.dropZone}>
                                    {droppedItems[img.id] && (
                                        <Image
                                            source={droppedItems[img.id].src}
                                            style={styles.image}
                                        />
                                    )}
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
        zIndex: 2,
        position: 'relative',
    },
    contenedorDer: {
        flex: 0.5,
        alignItems: 'center',
        borderWidth: 1,
        flexWrap: 'wrap',
        alignContent: 'space-around',
        pointerEvents: 'box-none',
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
        //backgroundColor: 'transparent',
        padding: 10,
        borderWidth: 1,
        pointerEvents: 'box-none',
    },
    dropZone: {
        width: 50,
        height: 50,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#b8860b',
        marginTop: 4,
        marginRight: 10,
        backgroundColor: 'rgba(255,0,0,0.3)',
    },
})

export default FinThePair
