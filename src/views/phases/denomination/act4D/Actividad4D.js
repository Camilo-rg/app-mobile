import React, { useRef, useState, useEffect, useCallback } from 'react'
import {
    View,
    Image,
    Text,
    ImageBackground,
    TouchableOpacity,
    BackHandler,
    StyleSheet,
} from 'react-native'
import { useFonts } from 'expo-font'
import * as ScreenOrientation from 'expo-screen-orientation'
import { BlurView } from 'expo-blur'
import * as Animatable from 'react-native-animatable'
import {
    DragDropContextProvider,
    Draggable,
    Droppable,
} from './componentes/dragAndDrope'
import LottieView from 'lottie-react-native'
import * as Speech from 'expo-speech'
import styles from './componentes/styles'
import { imagenes, celebracion } from './componentes/assets'
import { RP } from '../../../../utils/constants/routes.constants'

// Vestidos
const vestidosInitialList = [
    {
        id: 'vestido-rojo',
        nombre: 'vestido',
        color: 'rojo',
        descripcion: 'Lo coloco sobre mi cuerpo y es de color rojo',
        imagen: imagenes.vestidoRojo,
    },
    {
        id: 'vestido-azul',
        nombre: 'vestido',
        color: 'azul',
        descripcion: 'Lo coloco sobre mi cuerpo y es de color azul',
        imagen: imagenes.vestidoAzul,
    },
    {
        id: 'vestido-verde',
        nombre: 'vestido',
        color: 'verde',
        descripcion: 'Lo coloco sobre mi cuerpo y es de color verde',
        imagen: imagenes.vestidoVerde,
    },
]

// Zapatos
const zapatosInitialList = [
    {
        id: 'zapato-morado',
        nombre: 'zapato',
        color: 'morado',
        descripcion: 'Los colocó en mis pies y son de color morado',
        imagen: imagenes.zapatoMorado,
    },
    {
        id: 'zapato-amarillo',
        nombre: 'zapato',
        color: 'amarillo',
        descripcion: 'Los colocó en mis pies y son de color amarillo',
        imagen: imagenes.zapatoAmarillo,
    },
    {
        id: 'zapato-verde',
        nombre: 'zapato',
        color: 'verde',
        descripcion: 'Los colocó en mis pies y son de color verde',
        imagen: imagenes.zapatoVerde,
    },
]

// Bolsos
const bolsosInitialList = [
    {
        id: 'bolso-morado',
        nombre: 'bolso',
        color: 'morado',
        descripcion: 'Puedo guardar cosas en él y es color morado',
        imagen: imagenes.bolsoMorado,
    },
    {
        id: 'bolso-rosa',
        nombre: 'bolso',
        color: 'rosa',
        descripcion: 'Puedo guardar cosas en él y es color rosa',
        imagen: imagenes.bolsoRosa,
    },
    {
        id: 'bolso-verde',
        nombre: 'bolso',
        color: 'verde',
        descripcion: 'Puedo guardar cosas en él y es color verde',
        imagen: imagenes.bolsoVerde,
    },
]
const NotaAnimada = React.memo(({ mensaje, style }) => {
    return (
        <Animatable.View
            animation='fadeInDown'
            duration={500}
            pointerEvents='none'
            style={[
                {
                    position: 'absolute',
                    width: 140,
                    paddingTop: 60,
                    marginLeft: -40,
                    zIndex: 99,
                },
                style,
            ]}
        >
            <ImageBackground
                source={imagenes.nota}
                style={{
                    padding: 15,
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: 100,
                }}
                resizeMode='stretch'
            >
                <Text
                    style={{
                        textAlign: 'center',
                        fontSize: 16,
                        color: '#000',
                        fontFamily: 'Ocean',
                    }}
                >
                    {mensaje}
                </Text>
            </ImageBackground>
        </Animatable.View>
    )
})

// region COMPONENTE
const Act4D = ({ navigation }) => {
    const [nivelSuperado, setNivelSuperado] = useState(false)
    const [vestidos, setVestidos] = useState(vestidosInitialList)
    const [bolsos, setBolsos] = useState(bolsosInitialList)
    const [zapatos, setZapatos] = useState(zapatosInitialList)
    const [objetosColocados, setObjetosColocados] = useState({
        vestido: null,
        zapato: null,
        bolso: null,
    })

    const [notaVisible, setNotaVisible] = useState(false)
    const [mensajeActual, setMensajeActual] = useState('')
    const [posicionNota, setPosicionNota] = useState({ x: 0, y: 0 })

    const [puntaje, setPuntaje] = useState(0)
    const [errores, setErrores] = useState(0)
    const [showCelebration, setShowCelebration] = useState(false)
    const [textMessage, setTextMessage] = useState('')
    const [estampillasAmarillas, setEstampillasAmarillas] = useState(0)
    const [estampillasAzules, setEstampillasAzules] = useState(0)
    const [estampillasMoradas, setEstampillasMoradas] = useState(0)
    const [sobresVisibles, setSobresVisibles] = useState({
        vestido: true,
        zapato: true,
        bolso: true,
    })
    const prendasColocadas = useRef(0)
    const [notaActual, setNotaActual] = useState(null)
    const [mensajesPorCategoria, setMensajesPorCategoria] = useState({
        vestido: '',
        zapato: '',
        bolso: '',
    })
    const [containerLayout, setContainerLayout] = useState(null)

    const handleLayout = event => {
        const { x, y, width, height } = event.nativeEvent.layout
        setContainerLayout({ x, y, width, height })
    }

    const generarMensajesAleatorios = () => {
        return {
            vestido: getRandomMessage('vestido'),
            zapato: getRandomMessage('zapato'),
            bolso: getRandomMessage('bolso'),
        }
    }

    const resetGame = () => {
        setVestidos(vestidosInitialList)
        setBolsos(bolsosInitialList)
        setZapatos(zapatosInitialList)
        setObjetosColocados({ vestido: null, zapato: null, bolso: null })
        setSobresVisibles({ vestido: true, zapato: true, bolso: true })
        setErrores(0)
        prendasColocadas.current = 0
        setEstampillasAmarillas(0)
        setEstampillasAzules(0)
        setEstampillasMoradas(0)
        setNotaActual(null)
        setNotaVisible(false)
        setMensajesPorCategoria(generarMensajesAleatorios())
        mostrarMensaje('Vamos a intentarlo de nuevo. ¡Tú puedes!', 3000)
    }

    const handleSobreClick = (tipo, positionX, positionY) => {
        // Validar que el sobre esté visible
        if (!sobresVisibles[tipo]) return

        const mensaje = mensajesPorCategoria[tipo]
        setPosicionNota({ x: positionX, y: positionY })
        setMensajeActual(mensaje)

        const idPrendaEsperada = `${tipo}-${mensaje.split(' ').slice(-1)[0]}`
        setNotaActual(idPrendaEsperada)
        setNotaVisible(true)
    }

    const getRandomMessage = categoria => {
        const mensajesCategoria = {
            vestido: vestidosInitialList.map(item => item.descripcion),
            zapato: zapatosInitialList.map(item => item.descripcion),
            bolso: bolsosInitialList.map(item => item.descripcion),
        }
        const mensajes = mensajesCategoria[categoria]
        return mensajes[Math.floor(Math.random() * mensajes.length)]
    }

    const speak = async text => {
        return new Promise(resolve => {
            Speech.speak(text, { language: 'es', onDone: resolve })
        })
    }

    useEffect(() => {
        navigation.setOptions({
            headerShown: false,
        })
        setMensajesPorCategoria(generarMensajesAleatorios())
        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE)
        mostrarMensaje(
            'Tienes que seleccionar el objeto del armario, según lo que indica la instrucción del sobre',
            5000
        )

        return () => {
            ScreenOrientation.unlockAsync()
        }
    }, [])

    //region VOZ
    const mostrarMensaje = useCallback((mensaje, time) => {
        Speech.speak(mensaje, {
            language: 'es',
        })
        setTimeout(() => {
            setTextMessage('')
        }, time)
    }, [])

    // region LOGICA
    const handleDrop = useCallback(
        (item, droppableId) => {
            if (!notaActual) {
                mostrarMensaje(
                    'Primero lee una nota para saber qué prenda colocar',
                    2000
                )
                return
            }

            if (item.id !== notaActual) {
                // Caso error
                const newErrores = errores + 1
                setErrores(newErrores)

                if (newErrores >= 10) {
                    resetGame()
                    return
                }
                if (newErrores % 3 === 0) {
                    mostrarMensaje('Intentemos de nuevo', 2000)
                }
                return
            }

            setPuntaje(prevPuntaje => prevPuntaje + 1)
            prendasColocadas.current += 1
            console.log(prendasColocadas.current)

            switch (prendasColocadas.current) {
                case 1:
                    setEstampillasAmarillas(prev => prev + 1)
                    mostrarMensaje('¡Ganaste una estampilla amarilla!', 2000)
                    break
                case 2:
                    setEstampillasAzules(prev => prev + 1)
                    mostrarMensaje('¡Ganaste una estampilla azul!', 2000)
                    break
                case 3:
                    setEstampillasMoradas(prev => prev + 1)
                    mostrarMensaje('¡Ganaste una estampilla morada!', 2000)
                    break
            }

            setObjetosColocados(prev => {
                const nuevoEstado = {
                    ...prev,
                    [item.nombre]: {
                        id: item.id,
                        imagen: item.imagen,
                    },
                }

                if (
                    nuevoEstado.vestido !== null &&
                    nuevoEstado.zapato !== null &&
                    nuevoEstado.bolso !== null
                ) {
                    mostrarMensaje(
                        '¡Sara está lista para ir al centro comercial!',
                        3000
                    )
                    setTimeout(() => {
                        setNivelSuperado(true)
                        setShowCelebration(true)
                        mostrarMensaje(
                            '¡Felicitaciones! Has completado el nivel',
                            3000
                        )
                    }, 3000)
                }

                return nuevoEstado
            })
            setSobresVisibles(prev => ({ ...prev, [item.nombre]: false }))

            if (item.nombre === 'vestido') {
                setVestidos(prev => prev.filter(v => v.id !== item.id))
            } else if (item.nombre === 'zapato') {
                setZapatos(prev => prev.filter(z => z.id !== item.id))
            } else if (item.nombre === 'bolso') {
                setBolsos(prev => prev.filter(b => b.id !== item.id))
            }

            setNotaActual(null)
            setNotaVisible(false)
        },
        [notaActual, errores, prendasColocadas.current]
    )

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

    //region PANTALLA
    return (
        <ImageBackground source={imagenes.fondo} style={styles.container}>
            {showCelebration ? (
                <BlurView intensity={180} style={StyleSheet.absoluteFill}>
                <TouchableOpacity
                    style={StyleSheet.absoluteFill}
                    onPress={() => navigation.navigate(RP.actividad5D)}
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
                            Actividad 4: El closet de Ana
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
                        <DragDropContextProvider style={styles.contenedorActividad}>
                            <ImageBackground
                                style={styles.contenedorJuego}
                                source={imagenes.fondoEscena}
                                resizeMode='stretch'
                                onLayout={handleLayout}
                            >
                                {containerLayout && (
                                    <View
                                        style={{
                                            width: '100%',
                                            height: '100%',
                                            position: 'relative',
                                        }}
                                    >
                                        {/* Vestidos Draggables */}
                                        {vestidos.map((vestido, index) => (
                                            <Draggable
                                                key={vestido.id}
                                                item={vestido}
                                                style={{
                                                    ...styles.ropaDragZone,
                                                    width:
                                                        containerLayout.width * 0.18,
                                                    height:
                                                        containerLayout.height * 0.6,
                                                    bottom:
                                                        containerLayout.height *
                                                        0.15,
                                                    left:
                                                        containerLayout.width *
                                                            0.04 +
                                                        index *
                                                            containerLayout.width *
                                                            0.12,
                                                }}
                                                onDrop={handleDrop}
                                            >
                                                <Image
                                                    source={vestido.imagen}
                                                    style={styles.ropa}
                                                    resizeMode='contain'
                                                />
                                            </Draggable>
                                        ))}

                                        {/* Zapatos Draggables */}
                                        {zapatos.map((zapato, index) => (
                                            <Draggable
                                                key={zapato.id}
                                                item={zapato}
                                                style={{
                                                    ...styles.ropaDragZone,
                                                    width:
                                                        containerLayout.width * 0.2,
                                                    height:
                                                        containerLayout.height * 0.2,
                                                    bottom:
                                                        containerLayout.height *
                                                        0.01,
                                                    left:
                                                        containerLayout.width *
                                                            0.01 +
                                                        index *
                                                            containerLayout.width *
                                                            0.15,
                                                }}
                                                onDrop={handleDrop}
                                            >
                                                <Image
                                                    source={zapato.imagen}
                                                    style={styles.ropa}
                                                    resizeMode='contain'
                                                />
                                            </Draggable>
                                        ))}

                                        {/* Bolsos Draggables */}
                                        {bolsos.map((bolso, index) => (
                                            <Draggable
                                                key={bolso.id}
                                                item={bolso}
                                                style={{
                                                    ...styles.ropaDragZone,
                                                    width:
                                                        containerLayout.width * 0.2,
                                                    height:
                                                        containerLayout.height * 0.3,
                                                    bottom:
                                                        containerLayout.height * 0.7,
                                                    left:
                                                        containerLayout.width *
                                                            0.02 +
                                                        index *
                                                            containerLayout.width *
                                                            0.12,
                                                }}
                                                onDrop={handleDrop}
                                            >
                                                <Image
                                                    source={bolso.imagen}
                                                    style={styles.ropa}
                                                    resizeMode='contain'
                                                />
                                            </Draggable>
                                        ))}

                                        {/* Zona para soltar*/}
                                        <Droppable
                                            id={'target'}
                                            droppableId={'target'}
                                            style={{
                                                ...styles.saraDropZone,
                                                width: containerLayout.width * 0.3,
                                                height:
                                                    containerLayout.height * 0.95,
                                                bottom:
                                                    containerLayout.height * 0.01,
                                                left:
                                                    containerLayout.width / 2 -
                                                    containerLayout.width * 0.05,
                                            }}
                                        >
                                            {/* Sara */}
                                            <Image
                                                style={{
                                                    ...styles.sara,
                                                }}
                                                source={imagenes.sara}
                                            />
                                        </Droppable>

                                        {/* Sobres con notas */}
                                        {sobresVisibles.bolso && (
                                            <View
                                                style={{
                                                    position: 'absolute',
                                                    right:
                                                        containerLayout.width * 0.2,
                                                    bottom:
                                                        containerLayout.height * 0.7,
                                                }}
                                            >
                                                <TouchableOpacity
                                                    onPress={() =>
                                                        handleSobreClick(
                                                            'bolso',
                                                            120,
                                                            190
                                                        )
                                                    }
                                                >
                                                    <Animatable.Image
                                                        {...animaciones.pulso}
                                                        source={imagenes.sobre}
                                                        style={styles.sobre}
                                                    />
                                                </TouchableOpacity>
                                                {notaVisible &&
                                                    posicionNota.x === 120 && (
                                                        <NotaAnimada
                                                            mensaje={mensajeActual}
                                                        />
                                                    )}
                                            </View>
                                        )}

                                        {sobresVisibles.zapato && (
                                            <View
                                                style={{
                                                    position: 'absolute',
                                                    right:
                                                        containerLayout.width * 0.1,
                                                    bottom:
                                                        containerLayout.height * 0.6,
                                                }}
                                            >
                                                <TouchableOpacity
                                                    onPress={() =>
                                                        handleSobreClick(
                                                            'zapato',
                                                            60,
                                                            170
                                                        )
                                                    }
                                                >
                                                    <Animatable.Image
                                                        {...animaciones.pulso}
                                                        source={imagenes.sobre}
                                                        style={styles.sobre}
                                                    />
                                                </TouchableOpacity>
                                                {notaVisible &&
                                                    posicionNota.x === 60 && (
                                                        <NotaAnimada
                                                            mensaje={mensajeActual}
                                                        />
                                                    )}
                                            </View>
                                        )}

                                        {sobresVisibles.vestido && (
                                            <View
                                                style={{
                                                    position: 'absolute',
                                                    right: 0,
                                                    bottom:
                                                        containerLayout.height * 0.5,
                                                }}
                                            >
                                                <TouchableOpacity
                                                    onPress={() =>
                                                        handleSobreClick(
                                                            'vestido',
                                                            0,
                                                            150
                                                        )
                                                    }
                                                >
                                                    <Animatable.Image
                                                        {...animaciones.pulso}
                                                        source={imagenes.sobre}
                                                        style={styles.sobre}
                                                    />
                                                </TouchableOpacity>
                                                {notaVisible &&
                                                    posicionNota.x === 0 && (
                                                        <NotaAnimada
                                                            mensaje={mensajeActual}
                                                        />
                                                    )}
                                            </View>
                                        )}

                                        {/* Objetos colocados */}
                                        {objetosColocados.vestido && (
                                            <Image
                                                source={
                                                    objetosColocados.vestido.imagen
                                                }
                                                style={{
                                                    position: 'absolute',
                                                    width:
                                                        containerLayout.width * 0.18,
                                                    height:
                                                        containerLayout.height *
                                                        0.54,
                                                    bottom:
                                                        containerLayout.height *
                                                        0.12,
                                                    left:
                                                        containerLayout.width / 2 -
                                                        containerLayout.width * 0,
                                                    resizeMode: 'contain',
                                                }}
                                            />
                                        )}
                                        {objetosColocados.zapato && (
                                            <Image
                                                source={
                                                    objetosColocados.zapato.imagen
                                                }
                                                style={{
                                                    position: 'absolute',
                                                    width:
                                                        containerLayout.width * 0.2,
                                                    height:
                                                        containerLayout.height * 0.2,
                                                    bottom:
                                                        containerLayout.height * 0 -
                                                        15,
                                                    left:
                                                        containerLayout.width / 2 -
                                                        containerLayout.width * 0,
                                                    resizeMode: 'contain',
                                                }}
                                            />
                                        )}
                                        {objetosColocados.bolso && (
                                            <Image
                                                source={
                                                    objetosColocados.bolso.imagen
                                                }
                                                style={{
                                                    position: 'absolute',
                                                    width:
                                                        containerLayout.width * 0.16,
                                                    height:
                                                        containerLayout.height *
                                                        0.33,
                                                    bottom:
                                                        containerLayout.height *
                                                        0.12,
                                                    left:
                                                        containerLayout.width / 2 +
                                                        containerLayout.width * 0.14,
                                                    resizeMode: 'contain',
                                                }}
                                            />
                                        )}

                                        <Image
                                            style={{
                                                ...styles.closet,
                                                height: containerLayout.height * 0.8,
                                                width: containerLayout.width * 0.45,
                                                left: 0,
                                                bottom:
                                                    containerLayout.height * 0.02,
                                            }}
                                            source={imagenes.closet}
                                        />
                                    </View>
                                )}
                            </ImageBackground>
                        </DragDropContextProvider>

                        {/* Puntuación */}
                        <BlurView intensity={200} style={styles.blurPuntaje}>
                            <View>
                                <TouchableOpacity 
                                onPress={() => {
                                navigation.navigate(RP.actividad5D)
                                }}>
                                    <View>
                                    <Text style={[styles.txtpuntaje]}>PUNTAJE</Text>
                                    </View>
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
                    onPress={() => navigation.navigate('Actividad3')}
                >
                    <Text style={styles.TextoBoton}>--►</Text>
                </TouchableOpacity>
            </View> */}
        </ImageBackground>
    )
}

export default Act4D
