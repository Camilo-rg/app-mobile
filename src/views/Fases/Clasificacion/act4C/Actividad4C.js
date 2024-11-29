import React, { useRef, useState, useEffect } from 'react'
import {
    View,
    Image,
    Text,
    ImageBackground,
    TouchableOpacity,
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
} from '../../../../component/dragAndDrope'
import LottieView from 'lottie-react-native'
import * as Speech from 'expo-speech'
import styles from './styles'
import { imagenes, fonts, celebracion } from './assets'

// Libros
const librosInitialList = [
    {
        target: 'animales',
        imagen: imagenes.libroAnimales,
        imagen2: imagenes.libroAnimales2,
    },
    {
        target: 'deportes',
        imagen: imagenes.libroDeportes,
        imagen2: imagenes.libroDeportes2,
    },
    {
        target: 'musica',
        imagen: imagenes.libroMusica,
        imagen2: imagenes.libroMusica2,
    },
    {
        target: 'moda',
        imagen: imagenes.libroModa,
        imagen2: imagenes.libroModa2,
    },
    {
        target: 'cine',
        imagen: imagenes.libroCine,
        imagen2: imagenes.libroCine2,
    },
]

// region COMPONENTE
const Act4C = ({ navigation }) => {
    const [nivelSuperado, setNivelSuperado] = useState(false)
    const [puntaje, setPuntaje] = useState(0)
    const [errores, setErrores] = useState(0)
    const [fontsLoaded] = useFonts(fonts)
    const [showCelebration, setShowCelebration] = useState(false)
    const [textMessage, setTextMessage] = useState('')
    const categorias = useRef([
        { id: 0, nombre: 'animales', count: 0 },
        { id: 1, nombre: 'deportes', count: 0 },
        { id: 2, nombre: 'musica', count: 0 },
        { id: 3, nombre: 'moda', count: 0 },
        { id: 4, nombre: 'cine', count: 0 },
    ])
    const [pila1, setPila1] = useState(librosInitialList)
    const [pila2, setPila2] = useState(librosInitialList)
    const [estampillasAmarillas, setEstampillasAmarillas] = useState(0)
    const [estampillasAzules, setEstampillasAzules] = useState(0)
    const [estampillasMoradas, setEstampillasMoradas] = useState(0)
    const categoriasCompletas = useRef(0)

    //region VOZ
    const mostrarMensaje = (mensaje, time) => {
        setTextMessage(mensaje)

        Speech.speak(mensaje, {
            language: 'es-ES',
            voice: 'es-es-x-ana#female_2-local',
            rate: 1.3,
            pitch: 1,
            volume: 5,
        })

        setTimeout(() => {
            setTextMessage('')
        }, time)
    }
    useEffect(() => {
        navigation.setOptions({
            headerShown: false,
        })
        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE)
        mostrarMensaje('Coloca las revistas en el revistero que corresponda.', 5000)

        if (nivelSuperado) {
            setPila1([])
            setPila2([])
            setShowCelebration(true)
        } else {
            iniciarJuego()
        }

        return () => {
            ScreenOrientation.unlockAsync()
        }
    }, [nivelSuperado])

    // Reiniciar juego cada que cambia el nivel
    /* useEffect(() => {
        if (nivelSuperado) {
            setPila1([])
            setPila2([])
            setShowCelebration(true)
        } else {
            iniciarJuego()
        }
    }, [nivelSuperado]) */

    //region INICIAR

    // Funciones de lógica del juego
    const iniciarJuego = () => {
        setErrores(0)
        setEstampillasAmarillas(0)
        setEstampillasAzules(0)
        setEstampillasMoradas(0)
        categoriasCompletas.current = 0
        const arrayListPila1 = obtenerLibros(1)
        const arrayListPila2 = obtenerLibros(2)

        /* console.log('arrayListPila1:', arrayListPila1)
        console.log('arrayListPila2:', arrayListPila2) */

        setPila1(arrayListPila1.slice(0, 10))
        setPila2(arrayListPila2.slice(0, 10))
        /* console.log('Estado pila1 después de set: ', pila1)
        console.log('Estado pila2 después de set: ', pila2) */
    }

    const obtenerLibros = listaId => {
        let idCounter = 0
        let variacionEjeY = -20

        const newArray = [...librosInitialList, ...librosInitialList]
        newArray.sort(() => Math.random() - 0.5)

        return newArray.flatMap(libro => {
            const libros = {
                ...libro,
                id: idCounter++,
                y: variacionEjeY,
                listaId: listaId,
                x: Math.random() * (24 - 1) + 1,
            }
            // Registro de los valores de x e y
            //console.log('Valor de x:', libros.x, 'Valor de y:', libros.y)

            variacionEjeY += 11

            return libros
        })
    }

    // region LOGICA JUEGO
    const handleDrop = (item, droppableId, id) => {
        //caso errores
        if (item.target != droppableId) {
            // numero maximo de errores 30
            if (errores >= 29) {
                // reiniciar el juego
                iniciarJuego()
                mostrarMensaje(
                    'Coloca las revistas en el revistero que corresponda.',
                    5000
                )
                setErrores(0)
                return
            }
            setErrores(errores + 1)
            return
        }
        //caso exito
        let newPila = []
        if (item.listaId === 1) newPila = pila1.filter(libro => libro.id !== item.id)
        if (item.listaId === 2) newPila = pila2.filter(libro => libro.id !== item.id)
        const newCategorias = categorias.current.map(categoria => {
            if (categoria.nombre === item.target) {
                if (categoria.count < 3) {
                    return { ...categoria, count: categoria.count + 1 }
                }
                // Asignar estampillas dependiendo del número de categorias completadas
                categoriasCompletas.current++
                if (categoriasCompletas.current <= 2)
                    setEstampillasAmarillas(estampillasAmarillas + 1)
                else if (categoriasCompletas.current <= 4)
                    setEstampillasAzules(estampillasAzules + 1)
                else if (categoriasCompletas.current <= 6)
                    setEstampillasMoradas(estampillasMoradas + 1)
            }
            return categoria
        })
        // si todas las categorias estan completas
        if (categoriasCompletas.current === categorias.current.length) {
            setNivelSuperado(true)
            mostrarMensaje('Excelente, muy bien hecho!', 2000)
        } else {
            if (item.listaId === 1) {
                setPila1(newPila)
            }
            if (item.listaId === 2) {
                setPila2(newPila)
            }

            categorias.current = newCategorias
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

    if (!fontsLoaded) return null

    // region PANTALLA
    return (
        <ImageBackground source={imagenes.fondo} style={styles.container}>
            {showCelebration ? (
                <TouchableOpacity
                    style={StyleSheet.absoluteFill}
                    onPress={() => navigation.navigate('Actividad5cL1')}
                >
                    <View style={styles.celebrationContainer}>
                        <LottieView
                            source={celebracion}
                            autoPlay
                            loop={false}
                            style={{ width: 500, height: 340 }}
                        />
                        <Animatable.Text
                            animation='bounceIn'
                            duration={3000}
                            style={styles.floatingText}
                        >
                            ¡Felicidades Lo lograste manito!
                        </Animatable.Text>
                    </View>
                </TouchableOpacity>
            ) : (
                <>
                    <View style={{ marginLeft: 40, alignSelf: 'flex-start' }}>
                        <Text style={styles.instructions1}>
                            Actividad 4: Las revistas de María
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
                            {/* Contenedor de los libros */}

                            <ImageBackground
                                style={styles.contenedorLibros}
                                source={imagenes.fondoEscena}
                                resizeMode='stretch'
                            >
                                <View
                                    style={{
                                        width: 100,
                                        height: '100%',
                                        position: 'relative',
                                    }}
                                >
                                    {/* categoria de cine */}
                                    <Droppable
                                        id={'cine'}
                                        droppableId={'cine'}
                                        style={{
                                            ...styles.categoriasDropZone,
                                            bottom: 10,
                                            left: 140,
                                        }}
                                    >
                                        <Image
                                            style={styles.categoriasImagen}
                                            source={imagenes.cine}
                                        />
                                    </Droppable>
                                    {/* categoria de animales */}
                                    <Droppable
                                        id={'animales'}
                                        droppableId={'animales'}
                                        style={{
                                            ...styles.categoriasDropZone,
                                            bottom: 10,
                                            left: 240,
                                        }}
                                    >
                                        <Image
                                            style={styles.categoriasImagen}
                                            source={imagenes.animales}
                                        />
                                    </Droppable>
                                    {/* categoria de musica */}
                                    <Droppable
                                        id={'musica'}
                                        droppableId={'musica'}
                                        style={{
                                            ...styles.categoriasDropZone,
                                            bottom: 10,
                                            left: 340,
                                        }}
                                    >
                                        <Image
                                            style={styles.categoriasImagen}
                                            source={imagenes.musica}
                                        />
                                    </Droppable>
                                    {/* categoria de deportes */}
                                    <Droppable
                                        id={'deportes'}
                                        droppableId={'deportes'}
                                        style={{
                                            ...styles.categoriasDropZone,
                                            bottom: 100,
                                            left: 200,
                                        }}
                                    >
                                        <Image
                                            style={styles.categoriasImagen}
                                            source={imagenes.deportes}
                                        />
                                    </Droppable>
                                    {/* categoria de moda */}
                                    <Droppable
                                        id={'moda'}
                                        droppableId={'moda'}
                                        style={{
                                            ...styles.categoriasDropZone,
                                            bottom: 100,
                                            left: 300,
                                        }}
                                    >
                                        <Image
                                            style={styles.categoriasImagen}
                                            source={imagenes.moda}
                                        />
                                    </Droppable>
                                    {pila1.map((libro, index) => {
                                        /* console.log(
                                            'Renderizando libro de pila1: ',
                                            libro
                                        ) */
                                        if (index === pila1.length - 1) {
                                            return (
                                                <Draggable
                                                    key={`${libro.id}-${index}`}
                                                    id={index}
                                                    item={libro}
                                                    style={[
                                                        styles.librosDragZone,
                                                        {
                                                            position: 'absolute',
                                                            bottom: !isNaN(
                                                                libro.y + 70
                                                            )
                                                                ? libro.y
                                                                : 0,
                                                            left: !isNaN(libro.x)
                                                                ? libro.x
                                                                : 0,
                                                        },
                                                    ]}
                                                    onDrop={handleDrop}
                                                >
                                                    <Animatable.View
                                                        {...animaciones.pulso}
                                                        style={
                                                            styles.categoriasImagen
                                                        }
                                                    >
                                                        <Animatable.Image
                                                            animation={{
                                                                0: {
                                                                    transform: [
                                                                        {
                                                                            rotate: '0deg',
                                                                        },
                                                                        {
                                                                            translateX: 0,
                                                                        },
                                                                        {
                                                                            translateY: 70,
                                                                        },
                                                                        { scale: 1 },
                                                                    ],
                                                                },
                                                                1: {
                                                                    transform: [
                                                                        {
                                                                            rotate: '90deg',
                                                                        },
                                                                        {
                                                                            translateX: 0,
                                                                        },
                                                                        {
                                                                            translateY: 0,
                                                                        },
                                                                        {
                                                                            scale: 1.6,
                                                                        },
                                                                    ],
                                                                },
                                                            }}
                                                            duration={1000}
                                                            easing='ease-out'
                                                            iterationCount={1}
                                                            style={styles.libros}
                                                            source={libro.imagen2}
                                                        />
                                                    </Animatable.View>
                                                </Draggable>
                                            )
                                        } else {
                                            return (
                                                <View
                                                    key={libro.id}
                                                    style={[
                                                        styles.librosDragZone,
                                                        {
                                                            position: 'absolute',
                                                            bottom: libro.y,
                                                            left: libro.x || 0,
                                                        },
                                                    ]}
                                                >
                                                    <Image
                                                        style={styles.libros}
                                                        source={libro.imagen}
                                                    />
                                                </View>
                                            )
                                        }
                                    })}
                                </View>
                                <View
                                    style={{
                                        width: 110,
                                        height: '100%',
                                        position: 'relative',
                                        marginRight: 20,
                                    }}
                                >
                                    {pila2.map((libro, index) => {
                                        /* console.log(
                                            'Renderizando libro de pila2: ',
                                            libro
                                        ) */
                                        if (index === pila2.length - 1) {
                                            return (
                                                <Draggable
                                                    key={`${libro.id}-${index}`}
                                                    id={index}
                                                    item={libro}
                                                    style={[
                                                        styles.librosDragZone,
                                                        {
                                                            position: 'absolute',
                                                            bottom: !isNaN(
                                                                libro.y + 70
                                                            )
                                                                ? libro.y
                                                                : 0,
                                                            left: !isNaN(libro.x)
                                                                ? libro.x
                                                                : 0,
                                                        },
                                                    ]}
                                                    onDrop={handleDrop}
                                                >
                                                    <Animatable.View
                                                        {...animaciones.pulso}
                                                        style={
                                                            styles.categoriasImagen
                                                        }
                                                    >
                                                        <Animatable.Image
                                                            animation={{
                                                                0: {
                                                                    transform: [
                                                                        {
                                                                            rotate: '0deg',
                                                                        },
                                                                        {
                                                                            translateX: 0,
                                                                        },
                                                                        {
                                                                            translateY: 70,
                                                                        },
                                                                        { scale: 1 },
                                                                    ],
                                                                },
                                                                1: {
                                                                    transform: [
                                                                        {
                                                                            rotate: '90deg',
                                                                        },
                                                                        {
                                                                            translateX: 0,
                                                                        },
                                                                        {
                                                                            translateY: 0,
                                                                        },
                                                                        {
                                                                            scale: 1.6,
                                                                        },
                                                                    ],
                                                                },
                                                            }}
                                                            duration={1000}
                                                            easing='ease-out'
                                                            iterationCount={1}
                                                            style={styles.libros}
                                                            source={libro.imagen2}
                                                        />
                                                    </Animatable.View>
                                                </Draggable>
                                            )
                                        } else {
                                            return (
                                                <View
                                                    key={libro.id}
                                                    style={[
                                                        styles.librosDragZone,
                                                        {
                                                            position: 'absolute',
                                                            bottom: libro.y,
                                                            left: libro.x || 0,
                                                        },
                                                    ]}
                                                >
                                                    <Image
                                                        style={styles.libros}
                                                        source={libro.imagen}
                                                    />
                                                </View>
                                            )
                                        }
                                    })}
                                </View>
                            </ImageBackground>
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
            <View style={{ alignSelf: 'flex-end' }}>
                <TouchableOpacity
                    style={styles.cajaBoton}
                    onPress={() => navigation.navigate('Actividad5cL1')}
                >
                    <Text style={styles.TextoBoton}>--►</Text>
                </TouchableOpacity>
            </View>
        </ImageBackground>
    )
}

export default Act4C
