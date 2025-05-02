import React, { useState, useEffect } from 'react'
import {
    View,
    Image,
    Text,
    ImageBackground,
    TouchableOpacity,
    StatusBar,
    StyleSheet,
} from 'react-native'
import * as ScreenOrientation from 'expo-screen-orientation'
import { BlurView } from 'expo-blur'
import * as Animatable from 'react-native-animatable'
import {
    DragDropContextProvider,
    Draggable,
    Droppable,
} from './componente5S/dragAndDrope'
import LottieView from 'lottie-react-native'
import * as Speech from 'expo-speech'
import styles from './componente5S/styles'
import { imagenes, fonts, celebracion } from './componente5S/assets'
import { RP } from '../../../../utils/constants/routes.constants'

// kits
const kitsList = [
    { target: 'basura', imagen: imagenes.kitBasura },
    { target: 'lavamanos', imagen: imagenes.kitLavamanos },
    { target: 'ducha', imagen: imagenes.kitDucha },
    { target: 'inodoro', imagen: imagenes.kitInodoro },
]

// region COMPONENTE
const Act5S = ({ navigation }) => {
    const [nivelSuperado, setNivelSuperado] = useState(false)
    const [puntaje, setPuntaje] = useState(0)
    const [errores, setErrores] = useState(0)
    const [kits, setKits] = useState([])
    const [showCelebration, setShowCelebration] = useState(false)
    const [textMessage, setTextMessage] = useState('')

    const [estampillasAmarillas, setEstampillasAmarillas] = useState(0)
    const [estampillasAzules, setEstampillasAzules] = useState(0)
    const [estampillasMoradas, setEstampillasMoradas] = useState(0)

    const [containerLayout, setContainerLayout] = useState(null)

    const handleLayout = event => {
        const { x, y, width, height } = event.nativeEvent.layout
        setContainerLayout({ x, y, width, height })
    }
    //region VOZ
    const mostrarMensaje = (mensaje, time) => {
        setTextMessage(mensaje)
        Speech.speak(mensaje, { language: 'es' })
        setTimeout(() => {
            setTextMessage('')
        }, time)
    }
    useEffect(() => {
        navigation.setOptions({
            headerShown: false,
        })
        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE)
        mostrarMensaje(
            'Selecciona los kits de limpieza y arrástralos al lugar correspondiente.',
            5000
        )
        iniciarJuego()
        return () => {
            ScreenOrientation.unlockAsync()
        }
    }, [])

    useEffect(() => {
        if (nivelSuperado) {
            setKits([])
            setShowCelebration(true)
        }
    }, [nivelSuperado])

    //region INICIAR
    const iniciarJuego = () => {
        setErrores(0)
        setPuntaje(0)
        setKits(obtenerKits())
    }

    const obtenerKits = () => {
        return kitsList.map((kit, index) => ({
            ...kit,
            id: index,
            usado: false,
        }))
    }

    // region LOGICA JUEGO
    const handleDrop = (item, droppableId, id) => {
        // En caso de error
        if (item.target !== droppableId) {
            const nuevoErrores = errores + 1
            if (nuevoErrores >= 10) {
                iniciarJuego()
                mostrarMensaje(
                    'Selecciona los kits de limpieza y arrástralos al lugar correspondiente.',
                    5000
                )
                setErrores(0)
                return
            }
            if (nuevoErrores % 3 === 0) {
                mostrarMensaje(
                    'Selecciona el kit adecuado para limpiar ese lugar',
                    4000
                )
            }
            setErrores(nuevoErrores)
            return
        }
        // En caso de acierto
        setKits(prev =>
            prev.map(kit => {
                if (kit.id === item.id) {
                    return { ...kit, usado: true }
                }
                return kit
            })
        )
        const nuevoPuntaje = puntaje + 1

        setPuntaje(nuevoPuntaje)
        if (nuevoPuntaje == 4) setEstampillasMoradas(estampillasMoradas + 1)
        if (nuevoPuntaje == 3) setEstampillasAzules(estampillasAzules + 1)
        if (nuevoPuntaje == 2 || nuevoPuntaje == 1)
            setEstampillasAmarillas(estampillasAmarillas + 1)
        // Si se usó el último kit se completa el nivel
        if (nuevoPuntaje === 4) {
            setTimeout(() => {
                setNivelSuperado(true)
                mostrarMensaje('¡Gracias por limpiar el baño!', 2000)
            }, 500)
        }
    }

    // Animaciones
    const animaciones = {
        rotar: {
            animation: 'rotate',
            duration: 3000,
            easing: 'linear',
            iterationCount: 'infinite',
        },
        pulso: {
            animation: 'pulse',
            duration: 1000,
            easing: 'ease-in-out',
            iterationCount: 'infinite',
        },
    }

    // region PANTALLA
    return (
        <ImageBackground source={imagenes.fondo} style={styles.container}>
            <StatusBar hidden={true} />
            {showCelebration ? (
                <BlurView intensity={100} style={StyleSheet.absoluteFill}>
                <TouchableOpacity
                    style={StyleSheet.absoluteFill}
                    onPress={() => navigation.navigate(RP.phases)}
                >
                    <Animatable.View
                        animation='zoomIn'
                        duration={1500}
                        style={styles.congratulationsContainer}
                    >
                        <LottieView
                            source={celebracion}
                            autoPlay
                            loop
                            style={styles.lottieAnimation}
                        />
                        <Animatable.Text
                            animation='pulse'
                            iterationCount='infinite'
                            style={styles.congratulationsText}
                        >
                            🎉 ¡FELICITACIONES, LO LOGRASTE! 🎉
                        </Animatable.Text>
                    </Animatable.View>
                </TouchableOpacity>
            </BlurView>
            ) : (
                <>
                    <View style={{ marginLeft: 40, alignSelf: 'flex-start' }}>
                        <Text style={styles.instructions1}>
                            Actividad 5: Aseando el baño
                        </Text>
                    </View>
                    <View style={styles.innerContainer}>
                        {/* Contenedor del juego  */}
                        {textMessage && (
                            <View style={styles.contenedorBocina}>
                                <Image
                                    style={styles.bocina}
                                    source={imagenes.bocina}
                                />
                                <Text style={styles.bocinaText}>{textMessage}</Text>
                            </View>
                        )}
                        <DragDropContextProvider style={{ flex: 1 }}>
                            <View style={styles.contenedorActividad}>
                                {/* Escena del baño */}
                                <ImageBackground
                                    style={styles.fondoEscena}
                                    source={imagenes.fondoEscena}
                                    resizeMode='stretch'
                                    onLayout={handleLayout}
                                >
                                    {containerLayout && (
                                        <>
                                            {!kits[0].usado && (
                                                <Droppable
                                                    id='basura'
                                                    droppableId='basura'
                                                    style={{
                                                        position: 'absolute',
                                                        bottom: 0,
                                                        right: 0,
                                                        width:
                                                            containerLayout.width *
                                                            0.35,
                                                        height:
                                                            containerLayout.height *
                                                            0.25,
                                                    }}
                                                >
                                                    <Image
                                                        style={styles.areaImagen}
                                                        source={imagenes.areaBasura}
                                                    />
                                                </Droppable>
                                            )}
                                            {!kits[1].usado && (
                                                <Droppable
                                                    id='lavamanos'
                                                    droppableId='lavamanos'
                                                    style={{
                                                        position: 'absolute',
                                                        top:
                                                            containerLayout.height *
                                                            0.16,
                                                        left:
                                                            containerLayout.width *
                                                            0.46,
                                                        width:
                                                            containerLayout.width *
                                                            0.25,
                                                        height:
                                                            containerLayout.height *
                                                            0.6,
                                                    }}
                                                >
                                                    <Image
                                                        style={styles.areaImagen}
                                                        source={
                                                            imagenes.areaLavamanos
                                                        }
                                                    />
                                                </Droppable>
                                            )}
                                            {!kits[2].usado && (
                                                <Droppable
                                                    id='ducha'
                                                    droppableId='ducha'
                                                    style={{
                                                        position: 'absolute',
                                                        top:
                                                            containerLayout.height *
                                                            0.1,
                                                        left:
                                                            containerLayout.width *
                                                            0.08,
                                                        width:
                                                            containerLayout.width *
                                                            0.5,
                                                        height:
                                                            containerLayout.height *
                                                            0.9,
                                                    }}
                                                >
                                                    <Image
                                                        style={styles.areaImagen}
                                                        source={imagenes.areaDucha}
                                                    />
                                                </Droppable>
                                            )}
                                            {!kits[3].usado && (
                                                <Droppable
                                                    id='inodoro'
                                                    droppableId='inodoro'
                                                    style={{
                                                        position: 'absolute',
                                                        top:
                                                            containerLayout.height *
                                                            0.47,
                                                        left:
                                                            containerLayout.width *
                                                            0.74,
                                                        width:
                                                            containerLayout.width *
                                                            0.15,
                                                        height:
                                                            containerLayout.height *
                                                            0.25,
                                                    }}
                                                >
                                                    <Image
                                                        style={styles.areaImagen}
                                                        source={imagenes.areaInodoro}
                                                    />
                                                </Droppable>
                                            )}
                                        </>
                                    )}
                                </ImageBackground>
                                {/* Zonas de kist de limpieza */}
                                <View style={styles.kitPanel}>
                                    {kits.map(kit => (
                                        <View
                                            key={kit.id}
                                            style={[styles.kitDragZone]}
                                        >
                                            <Text style={styles.kitText}>
                                                {kit.target.toUpperCase()}
                                            </Text>
                                            {!kit.usado && (
                                                <Draggable
                                                    id={kit.id.toString()}
                                                    item={kit}
                                                    onDrop={handleDrop}
                                                >
                                                    <View style={styles.kitItem}>
                                                        <Animatable.Image
                                                            {...animaciones.pulso}
                                                            style={styles.kitImage}
                                                            source={kit.imagen}
                                                        />
                                                    </View>
                                                </Draggable>
                                            )}
                                        </View>
                                    ))}
                                </View>
                            </View>
                        </DragDropContextProvider>

                        {/* Puntuación */}
                        <BlurView intensity={200} style={styles.blurPuntaje}>
                            <View>
                                <Text style={styles.txtpuntaje}>PUNTAJE</Text>
                            </View>
                            <View style={styles.viewScore}>
                                <Text style={{ fontSize: 40 }}>{puntaje}</Text>
                            </View>

                            {/* Estampillas */}
                            {[
                                {
                                    color: 'Amarilla',
                                    estampillas: estampillasAmarillas,
                                },
                                { color: 'Azul', estampillas: estampillasAzules },
                                { color: 'Morada', estampillas: estampillasMoradas },
                            ].map(({ color, estampillas }) => (
                                <View style={{ flexDirection: 'row' }} key={color}>
                                    <View>
                                        <Animatable.Image
                                            {...animaciones.rotar}
                                            style={styles.estampillas}
                                            source={imagenes[`estampilla${color}`]}
                                        />
                                    </View>
                                    <View
                                        style={{
                                            alignSelf: 'flex-end',
                                            flexDirection: 'row',
                                        }}
                                    >
                                        <Text style={styles.txtPuntajeInterno}>
                                            {' '}
                                            x{' '}
                                        </Text>
                                        <Text style={styles.txtPuntajeInterno}>
                                            {estampillas}
                                        </Text>
                                    </View>
                                </View>
                            ))}
                            <View style={{ flexDirection: 'row' }}>
                                <Text
                                    style={[
                                        styles.txtpuntaje,
                                        { fontSize: 18 },
                                        { color: 'red' },
                                    ]}
                                >
                                    Errores{' '}
                                </Text>
                                <Text
                                    style={[
                                        styles.txtPuntajeInterno,
                                        { fontSize: 20 },
                                        { color: 'red' },
                                    ]}
                                >
                                    x {errores}
                                </Text>
                            </View>
                        </BlurView>
                    </View>
                </>
            )}

            {/* Botón de navegación */}
            {/* <View style={{ alignSelf: 'flex-end' }}>
                <TouchableOpacity
                    style={styles.cajaBoton}
                    onPress={() => navigation.navigate('phases')}
                >
                    <Text style={styles.TextoBoton}>--►</Text>
                </TouchableOpacity>
            </View> */}
        </ImageBackground>
    )
}

export default Act5S
