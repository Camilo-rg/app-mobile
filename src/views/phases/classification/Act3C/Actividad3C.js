import React, { useRef, useState, useEffect } from 'react'
import {
    View,
    StyleSheet,
    Image,
    Text,
    ImageBackground,
    TouchableOpacity,
} from 'react-native'
import * as ScreenOrientation from 'expo-screen-orientation'
import { BlurView } from 'expo-blur'
import * as Animatable from 'react-native-animatable'
import LottieView from 'lottie-react-native'
import * as Speech from 'expo-speech'
import { imagenes, celebracion } from './componentes3c/assets.js'
import {
    Draggable,
    DragDropContextProvider,
    Droppable,
} from './componentes3c/dragAndDrope.js'
import styles from './componentes3c/styles.js'
import { RP } from '../../../../utils/constants/routes.constants.js'


// Frutas
const frutasInitialList = [
    { id: 'fresa', nombre: 'fresa', imagen: imagenes.fresa },
    { id: 'naranja', nombre: 'naranja', imagen: imagenes.naranja },
    { id: 'cereza', nombre: 'cereza', imagen: imagenes.cereza },
    { id: 'sandia', nombre: 'sandia', imagen: imagenes.sandia },
    { id: 'banano', nombre: 'banano', imagen: imagenes.banano },
    { id: 'uva', nombre: 'uva', imagen: imagenes.uva },
]

// region COMPONENTE
const Act3C = ({ navigation }) => {
    const [nivel, setNivel] = useState(1)
    const frutasPorBolsa = useRef(3)
    const [puntaje, setPuntaje] = useState(0)
    const [errores, setErrores] = useState(0)
    const [bolsasDeFrutas, setBolsasDeFrutas] = useState(frutasInitialList)
    const [frutas, setFrutas] = useState(frutasInitialList)
    const [showCelebration, setShowCelebration] = useState(false)
    const [textMessage, setTextMessage] = useState('')
    const [estampillasAmarillas, setEstampillasAmarillas] = useState(0)
    const [estampillasAzules, setEstampillasAzules] = useState(0)
    const [estampillasMoradas, setEstampillasMoradas] = useState(0)
    const bolsasLlenas = useRef(0)

    useEffect(() => {
        navigation.setOptions({
            headerShown: false,
        })
        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE)
        mostrarMensaje('Arrastra la fruta a su costal correspondiente.', 5000)

        return () => {
            ScreenOrientation.unlockAsync()
        }
    }, [])

    //region VOZ
    const mostrarMensaje = async (mensaje, time) => {
        setTextMessage(mensaje)

        Speech.speak(mensaje, {
            language: 'es-ES',
            rate: 1.0,
            pitch: 1,
        })

        setTimeout(() => {
            setTextMessage('')
        }, time)
    }

    // Reiniciar juego cada que cambia el nivel
    useEffect(() => {
        if (nivel === 4) {
            // Acción cuando el nivel sea 4
            setFrutas([])
            setShowCelebration(true)
            // setNivel(1); // quitar para que no reinicie desde el nivel 1 de nuevo
        } else {
            iniciarJuego()
        }
    }, [nivel])

    //region INICIAR

    // Funciones de lógica del juego
    const iniciarJuego = () => {
        setErrores(0)
        setEstampillasAmarillas(0)
        setEstampillasAzules(0)
        setEstampillasMoradas(0)
        bolsasLlenas.current = 0
        const arrayListbolsas = obtenerBolsasDeFrutas(frutasInitialList, nivel * 2)
        const arrayListFrutas = obtenerFrutas(
            arrayListbolsas,
            frutasPorBolsa.current,
            10,
            40,
            10,
            40
        )
        setBolsasDeFrutas(arrayListbolsas)
        setFrutas(arrayListFrutas)
    }

    const obtenerBolsasDeFrutas = (frutas, cantidad) => {
        if (frutas.legnth < cantidad) cantidad = frutas
        const indicesAleatorios = new Set()
        while (indicesAleatorios.size < cantidad) {
            indicesAleatorios.add(Math.floor(Math.random() * frutas.length))
        }

        return Array.from(indicesAleatorios).map(index => ({
            ...frutas[index],
            frutasCount: 0,
        }))
    }

    const obtenerFrutas = (frutas, cantidad, minX, maxX, minY, maxY) => {
        let idCounter = 0
        return frutas.flatMap(fruta =>
            Array.from({ length: cantidad }, () => {
                const x = Math.floor(Math.random() * (maxX - minX + 1)) + minX || 0
                const y = Math.floor(Math.random() * (maxY - minY + 1)) + minY || 0
                return {
                    ...fruta,
                    id: idCounter++,
                    x: x,
                    y: y,
                }
            })
        )
    }

    // region LOGICA JUEGO
    const handleDrop = (item, droppableId) => {
        //caso errores
        if (item.nombre != droppableId) {
            setErrores(errores + 1)
            // numero maximo de errores
            if (errores >= 14) {
                // reiniciar el nivel
                setNivel(nivel)
                iniciarJuego()
                mostrarMensaje(
                    'Arrastra la fruta a su costal correspondiente.',
                    5000
                )
            }
            return
        }
        //caso exito
        const newFrutas = frutas.filter(fruta => fruta.id !== item.id)
        const newBolsasDeFrutas = bolsasDeFrutas.map(bolsa => {
            if (bolsa.id === droppableId) {
                if (bolsa.frutasCount < frutasPorBolsa.current - 1) {
                    return { ...bolsa, frutasCount: bolsa.frutasCount + 1 }
                }
                // Asignar estampillas dependiendo del número de bolsas llenadas
                bolsasLlenas.current++
                if (bolsasLlenas.current <= 2)
                    setEstampillasAmarillas(estampillasAmarillas + 1)
                else if (bolsasLlenas.current <= 4)
                    setEstampillasAzules(estampillasAzules + 1)
                else if (bolsasLlenas.current <= 6)
                    setEstampillasMoradas(estampillasMoradas + 1)
            }
            return bolsa
        })
        // si todas las bolsas estan llenas
        if (bolsasLlenas.current === bolsasDeFrutas.length) {
            setNivel(nivel + 1)
            mostrarMensaje('Felicidades, lo lograste', 2000)
        } else {
            setFrutas(newFrutas)
            setBolsasDeFrutas(newBolsasDeFrutas)
            setPuntaje(puntaje + 1)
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
            {showCelebration ? (
                <BlurView intensity={180} style={StyleSheet.absoluteFill}>
                <TouchableOpacity
                    style={StyleSheet.absoluteFill}
                    onPress={() => navigation.navigate(RP.actividad4C)}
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
                            animation='bounceIn'
                            duration={3000}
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
                            Actividad 3: Ayudando a Ana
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
                        <DragDropContextProvider key={nivel} style={styles.contenedorActividad}>
                            {/* Contenedor de frutas */}

                            <ImageBackground
                                style={styles.contenedorFrutas}
                                source={imagenes.mesa}
                                resizeMode='cover'
                            >
                                {frutas.map((fruta, index) => (
                                    <Draggable
                                        key={index}
                                        id={index}
                                        item={fruta}
                                        style={[
                                            styles.frutasDragZone,
                                            { top: `${fruta.y || 0}%` },
                                            { left: `${fruta.x || 0}%` },
                                        ]}
                                        onDrop={handleDrop}
                                    >
                                        <Image
                                            style={styles.frutas}
                                            source={fruta.imagen}
                                        />
                                    </Draggable>
                                ))}
                            </ImageBackground>

                            {/* Contenedor de bolsas */}
                            <View style={styles.contenedorBolsas}>
                                {bolsasDeFrutas.map((fruta, index) => (
                                    <Droppable
                                        key={index}
                                        id={index}
                                        droppableId={fruta.id}
                                        style={styles.bolsasDropZone}
                                    >
                                        <Animatable.View
                                            {...animaciones.pulso}
                                            style={styles.bolsasFondo}
                                        >
                                            <Image
                                                style={{
                                                    height: '100%',
                                                    width: '100%',
                                                    resizeMode: 'stretch',
                                                }}
                                                source={imagenes.bolsa}
                                            />
                                            <Image
                                                style={styles.bolsasItem}
                                                source={fruta.imagen}
                                            />
                                        </Animatable.View>
                                    </Droppable>
                                ))}
                            </View>
                        </DragDropContextProvider>

                        {/* Puntuación */}
                        <BlurView intensity={200} style={styles.blurPuntaje}>
                            <View>
                                <TouchableOpacity
                                    onPress={() => {
                                    navigation.navigate(RP.actividad4C)
                                }}
                                >
                                <Text style={styles.txtpuntaje}>PUNTAJE</Text>
                                </TouchableOpacity>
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
                    onPress={() => {
                        setNivel(1)
                        navigation.navigate('Actividad4C')
                    }}
                >
                    <Text style={styles.TextoBoton}>--►</Text>
                </TouchableOpacity>
            </View> */}
        </ImageBackground>
    )
}

export default Act3C
