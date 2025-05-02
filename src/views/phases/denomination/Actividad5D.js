import React, { useState, useEffect } from 'react'
import {
    View,
    Text,
    TouchableOpacity,
    Image,
    Alert,
    StyleSheet,
    ScrollView,
    ImageBackground,
    StatusBar,
} from 'react-native'
import * as Speech from 'expo-speech'
import { BlurView } from 'expo-blur'
import { useFonts } from 'expo-font'
import * as Animatable from 'react-native-animatable'
import * as ScreenOrientation from 'expo-screen-orientation'
import { RP } from '../../../utils/constants/routes.constants'

const frutilla = require('../../../assets/ActImg/frutilla.png')
const banana = require('../../../assets/ActImg/banana.png')
const limon = require('../../../assets/ActImg/limon.png')
const uva = require('../../../assets/ActImg/uva.png')
const manzana = require('../../../assets/ActImg/manzana.png')
const pera = require('../../../assets/ActImg/pera.png')
const fondo = require('../../../assets/ActImg/fases1.png')
const mesa = require('../../../assets/ActImg/mesa2.png')

const Opcion = ({
    titulo,
    opciones,
    onSeleccionar,
    categoria,
    seleccionCorrecta,
    seleccion,
    nivel,
}) => {
    const [mostrarOpciones, setMostrarOpciones] = useState(true)

    useEffect(() => {
        setMostrarOpciones(true) // Resetea al cambiar de nivel
    }, [nivel])

    const manejarSeleccion = opcion => {
        if (opcion === seleccionCorrecta) {
            setMostrarOpciones(false) // Oculta opciones incorrectas si es correcta
        } else {
            setMostrarOpciones(true) // Muestra todas las opciones si es incorrecta
        }
        onSeleccionar(opcion)
    }

    return (
        <View style={styles.opcion}>
            <TouchableOpacity
                onPress={() =>
                    Speech.speak(titulo, {
                        language: 'es-ES',
                        voice: 'es-es-x-ana#female_2-local',
                        rate: 1.8,
                        pitch: 1,
                        volume: 1,
                    })
                }
                style={styles.bocinaContainer}
            >
                <Text style={styles.titulo}>🔊 {titulo}</Text>
            </TouchableOpacity>
            <View style={styles.opcionesGrid}>
                {opciones.map((opcion, index) => (
                    <TouchableOpacity
                        key={index}
                        style={[
                            styles.botonOpcion,
                            seleccion === opcion && opcion === seleccionCorrecta
                                ? styles.opcionCorrecta
                                : seleccion === opcion &&
                                  opcion !== seleccionCorrecta
                                ? styles.opcionIncorrecta
                                : !mostrarOpciones && opcion !== seleccionCorrecta
                                ? styles.opcionOculta
                                : null,
                        ]}
                        onPress={() => manejarSeleccion(opcion)}
                    >
                        <Text style={styles.opcionTexto}>{opcion}</Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    )
}
// Componente principal de la actividad
const Act5D = ({ navigation }) => {
    useEffect(() => {
        navigation.setOptions({
            headerShown: false,
        })
        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE)
        iniciarActividad()

        return () => {
            ScreenOrientation.unlockAsync()
        }
    }, [])

    const [nivel, setNivel] = useState(1)
    const [errores, setErrores] = useState(0)
    const [objeto, setObjeto] = useState({
        imagen: frutilla,
        nombre: 'Dulce',
        color: 'Rojo',
        categoria: 'Fruta',
        posicion: 'Arriba',
    })
    const [selecciones, setSelecciones] = useState({
        nombre: null,
        color: null,
        categoria: null,
        posicion: null,
    })

    useEffect(() => {
        setSelecciones({
            nombre: null,
            color: null,
            categoria: null,
            posicion: null,
        })
    }, [nivel])

    const iniciarActividad = () => {
        Speech.speak('Bienvenido', {
            language: 'es-ES',
            voice: 'es-es-x-ana#female_2-local',
            rate: 1.5,
            pitch: 1,
            volume: 5,
        })
    }

    const manejarOpcionSeleccionada = (categoria, seleccion) => {
        const esCorrecto = verificarRespuesta(categoria, seleccion)

        setSelecciones(prev => {
            const nuevasSelecciones = { ...prev, [categoria]: seleccion }

            // Verificar si todas las respuestas son correctas después de actualizar el estado
            if (
                esCorrecto &&
                Object.keys(nuevasSelecciones).every(
                    key => nuevasSelecciones[key] === objeto[key]
                )
            ) {
                Alert.alert(
                    '¡Correcto!',
                    `¡Bien hecho! Avanzaste al nivel ${nivel + 1}/5`
                )
                avanzarNivel()
            } else if (!esCorrecto) {
                setErrores(prevErrores => prevErrores + 1)
                if (errores >= 9) {
                    reiniciarNivel()
                }
            }

            return nuevasSelecciones
        })
    }
    const verificarRespuesta = (categoria, seleccion) => {
        return objeto[categoria] === seleccion
    }

    const reiniciarNivel = () => {
        if (nivel === 1) {
            setErrores(0)

            setSelecciones({
                nombre: null,
                color: null,
                categoria: null,
                posicion: null,
            })
            cambiarObjeto()
        } else {
            setNivel(prev => prev - 1)
            setErrores(0)
            setSelecciones({
                nombre: null,
                color: null,
                categoria: null,
                posicion: null,
            })
            cambiarObjeto()
        }
    }

    const avanzarNivel = () => {
        if (nivel === 4) {
            Alert.alert('¡Felicidades!', '¡Has completado el juego!', [
                {
                    text: 'OK',
                    onPress: () => {
                        setNivel(0)
                        setErrores(0)
                        cambiarObjeto()
                        navigation.navigate(RP.phases) // Navegación segura aquí
                    },
                },
            ])
        } else {
            setNivel(prev => prev + 1)
            setErrores(0)
            cambiarObjeto()
        }
    }

    const cambiarObjeto = () => {
        const nuevosObjetos = [
            {
                nombre: 'Ácido',
                color: 'Verde',
                categoria: 'Fruta',
                posicion: 'Derecha',
                imagen: limon,
            },
            {
                nombre: 'Ácido',
                color: 'Verde',
                categoria: 'Fruta',
                posicion: 'Abajo',
                imagen: limon,
            },
            {
                nombre: 'Dulce',
                color: 'Amarillo',
                categoria: 'Fruta',
                posicion: 'Arriba',
                imagen: banana,
            },
            {
                nombre: 'Dulce',
                color: 'Rojo',
                categoria: 'Fruta',
                posicion: 'Izquierda',
                imagen: manzana,
            },
            {
                nombre: 'Ácido',
                color: 'Verde',
                categoria: 'Fruta',
                posicion: 'Arriba',
                imagen: limon,
            },
            {
                nombre: 'Dulce',
                color: 'Purpura',
                categoria: 'Fruta',
                posicion: 'Derecha',
                imagen: uva,
            },
            {
                nombre: 'Dulce',
                color: 'Verde',
                categoria: 'Fruta',
                posicion: 'Abajo',
                imagen: pera,
            },
            {
                nombre: 'Dulce',
                color: 'Verde',
                categoria: 'Fruta',
                posicion: 'Derecha',
                imagen: pera,
            },
            {
                nombre: 'Dulce',
                color: 'Purpura',
                categoria: 'Fruta',
                posicion: 'Abajo',
                imagen: uva,
            },
            {
                nombre: 'Dulce',
                color: 'Amarillo',
                categoria: 'Fruta',
                posicion: 'Izquierda',
                imagen: banana,
            },
            {
                nombre: 'Dulce',
                color: 'Purpura',
                categoria: 'Fruta',
                posicion: 'Izquierda',
                imagen: uva,
            },
            {
                nombre: 'Dulce',
                color: 'Purpura',
                categoria: 'Fruta',
                posicion: 'Derecha',
                imagen: uva,
            },
            {
                nombre: 'Dulce',
                color: 'Rojo',
                categoria: 'Fruta',
                posicion: 'Arriba',
                imagen: manzana,
            },
            {
                nombre: 'Ácido',
                color: 'Verde',
                categoria: 'Fruta',
                posicion: 'Izquierda',
                imagen: limon,
            },
            {
                nombre: 'Dulce',
                color: 'Rojo',
                categoria: 'Fruta',
                posicion: 'Derecha',
                imagen: manzana,
            },
            {
                nombre: 'Dulce',
                color: 'Rojo',
                categoria: 'Fruta',
                posicion: 'Abajo',
                imagen: manzana,
            },
            {
                nombre: 'Dulce',
                color: 'Verde',
                categoria: 'Fruta',
                posicion: 'Arriba',
                imagen: pera,
            },
            {
                nombre: 'Dulce',
                color: 'Amarillo',
                categoria: 'Fruta',
                posicion: 'Abajo',
                imagen: banana,
            },
            {
                nombre: 'Dulce',
                color: 'Verde',
                categoria: 'Fruta',
                posicion: 'Izquierda',
                imagen: pera,
            },
            {
                nombre: 'Dulce',
                color: 'Amarillo',
                categoria: 'Fruta',
                posicion: 'Derecha',
                imagen: banana,
            },
        ]
        const nuevoObjeto =
            nuevosObjetos[Math.floor(Math.random() * nuevosObjetos.length)]
        setObjeto(nuevoObjeto)
        setSelecciones({
            nombre: null,
            color: null,
            categoria: null,
            posicion: null,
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
            source={require('../../../assets/Actfondos/wallpaper5.png')}
            style={styles.container}
        >
            <StatusBar hidden={true} />
            <View
                style={{
                    marginLeft: 40,
                    alignSelf: 'flex-start',
                }}
            >
                <Text style={styles.nameActi}>Actividad 5: ¿Qué soy?</Text>
            </View>
            <View style={styles.innerContainer}>
                <View style={styles.contenedorActividad}>
                    <View style={styles.nivelContainer}>
                        <Text style={styles.nivelTexto}>Nivel: {nivel}/5</Text>
                    </View>
                    <View style={styles.nivelErrores}>
                        <Text style={styles.nivelTexto}>Intentos: {errores}/10</Text>
                    </View>
                    <Text style={styles.instrucciones}>
                        Presiona el bocina debajo, luego de escuchar la pregunta,
                        escoge cual es la opcion que describe el objeto que se
                        encuentra arriba.
                    </Text>
                    <View style={styles.tableContainer}>
                        <Image source={mesa} style={styles.mesa} />
                        <Image
                            source={objeto.imagen}
                            style={[styles.objeto, posicionStyles[objeto.posicion]]}
                        />
                    </View>
                    <View style={styles.opcionesContainer}>
                        <Opcion
                            titulo='¿Cuál es su sabor?'
                            opciones={['Dulce', 'Amargo', 'Salado', 'Ácido']}
                            onSeleccionar={seleccion =>
                                manejarOpcionSeleccionada('nombre', seleccion)
                            }
                            categoria='nombre'
                            seleccionCorrecta={objeto.nombre}
                            seleccion={selecciones.nombre}
                            nivel={nivel}
                        />
                        <Opcion
                            titulo='¿Qué es?'
                            opciones={['Color', 'Animal', 'Fruta', 'Ropa']}
                            onSeleccionar={seleccion =>
                                manejarOpcionSeleccionada('categoria', seleccion)
                            }
                            categoria='categoria'
                            seleccionCorrecta={objeto.categoria}
                            seleccion={selecciones.categoria}
                            nivel={nivel}
                        />
                        <Opcion
                            titulo='¿De qué color es?'
                            opciones={['Purpura', 'Amarillo', 'Rojo', 'Verde']}
                            onSeleccionar={seleccion =>
                                manejarOpcionSeleccionada('color', seleccion)
                            }
                            categoria='color'
                            seleccionCorrecta={objeto.color}
                            seleccion={selecciones.color}
                            nivel={nivel}
                        />
                        <Opcion
                            titulo='¿Donde esta?'
                            opciones={['Arriba', 'Abajo', 'Derecha', 'Izquierda']}
                            onSeleccionar={seleccion =>
                                manejarOpcionSeleccionada('posicion', seleccion)
                            }
                            categoria='posicion'
                            seleccionCorrecta={objeto.posicion}
                            seleccion={selecciones.posicion}
                            nivel={nivel}
                        />
                    </View>
                </View>
                <BlurView intensity={160} style={styles.blurPuntaje}>
                    <TouchableOpacity 
                    onPress={() => {
                    navigation.navigate(RP.phases)
                    }}>
                        <View>
                        <Text style={[styles.txtpuntaje]}>PUNTAJE</Text>
                        </View>
                    </TouchableOpacity>
                    <View style={styles.viewScore}>
                        <Text style={{ fontSize: 40 }}>0</Text>
                    </View>
                    <View style={{ flexDirection: 'row' }}>
                        <View>
                            <Animatable.Image
                                {...animaciones}
                                style={styles.estampillas}
                                source={require('../../../assets/estampillas/estampillaAmarilla.png')}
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
                                source={require('../../../assets/estampillas/estampillaAzul.png')}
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
                                source={require('../../../assets/estampillas/estampillaMorada.png')}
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
        </ImageBackground>
    )
}

const posicionStyles = {
    Arriba: { position: 'absolute', top: -20, left: '7%' },
    Abajo: { position: 'absolute', bottom: 0, left: '7%' },
    Izquierda: { position: 'absolute', left: -30, top: '40%' },
    Derecha: { position: 'absolute', right: -30, top: '40%' },
}

const styles = StyleSheet.create({
    opcionIncorrecta: {
        backgroundColor: 'red', // Opcional: fondo rojo para incorrectas
    },
    opcionOculta: {
        opacity: 0, // Ocultar opción incorrecta
    },
    background: { flex: 1, resizeMode: 'cover', justifyContent: 'center' },
    tableContainer: {
        flexDirection: 'row', // Alineación horizontal de los elementos dentro del contenedor
        justifyContent: 'center', // Centra los elementos horizontalmente
        alignItems: 'center', // Centra los elementos verticalmente
        marginBottom: -10, // Margen inferior para separar de otros elementos
        position: 'relative', // Permite posicionar el objeto de manera absoluta dentro de este contenedor
    },
    mesa: { width: 240, height: 100, resizeMode: 'contain' }, // Reducido el tamaño de la mesa
    objeto: { width: 50, height: 50, borderRadius: 30 }, // Reducido el tamaño del objeto
    nameActi: {
        fontSize: 30,
        fontFamily: 'Akaju',
        color: '#a0522d',
        textAlign: 'left',
        marginTop: -10,
        textShadowColor: 'rgba(0, 0, 0, 0.2)',
        textShadowOffset: { width: 1, height: 2 },
        textShadowRadius: 10,
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    innerContainer: {
        flex: 0.95,
        flexDirection: 'row',
        width: '95%',
        justifyContent: 'space-between',
    },
    contenedorActividad: {
        flex: 0.82,
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        //borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
    },
    blurPuntaje: {
        flex: 0.16,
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
    estampillas: {
        width: 55,
        height: 55,
        resizeMode: 'stretch',
    },
    txtPuntajeInterno: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#a0522d',
    },
    txtpuntaje: {
        fontSize: 20,
        fontFamily: 'Ocean',
        color: '#a0522d',
        margin: 20,
    },
    instrucciones: {
        textAlign: 'center',
        fontSize: 16, // Reducido el tamaño de fuente
        color: '#34495e',
        marginBottom: 20,
        paddingHorizontal: 70,
        marginTop: 10,
    },
    nivelContainer: {
        position: 'absolute',
        top: 60,
        left: 5,
        backgroundColor: '#f1c40f',
        padding: 4,
        borderRadius: 5,
    },
    nivelErrores: {
        position: 'absolute',
        top: 60,
        right: 5,
        backgroundColor: '#e74c3c',
        padding: 4,
        borderRadius: 5,
    },
    nivelTexto: { fontSize: 20, color: '#fff' },
    opcionesContainer: {
        marginVertical: 8,
        padding: 0,
        marginTop: 20,
        flexDirection: 'row', // Alineación horizontal de los elementos
        flexWrap: 'wrap', // Permite que los elementos se envuelvan en múltiples filas
        justifyContent: 'space-between', // Espaciado entre columnas
    },
    opcion: { marginHorizontal: 10 },
    bocinaContainer: { marginBottom: 5 },
    titulo: {
        fontSize: 14, // Reducido el tamaño de fuente del título
        textAlign: 'center',
    },
    opcionesGrid: {
        flexDirection: 'row', // Alineación horizontal de los elementos
        flexWrap: 'wrap', // Permite que los elementos se envuelvan en múltiples filas
        justifyContent: 'space-between', // Distribuye el espacio uniformemente entre los elementos
        alignItems: 'center',
        margin: 6,
        // Centra los elementos verticalmente
    },
    botonOpcion: {
        backgroundColor: '#e67e22',
        padding: 5,
        margin: 2,
        borderRadius: 5,
        flex: 1,
        minWidth: '45%', // Reducido el ancho mínimo para que se ajusten mejor
    },
    opcionTexto: {
        textAlign: 'center',
        color: '#fff',
        fontSize: 15, // Reducido el tamaño de fuente de la opción
    },
    opcionCorrecta: { backgroundColor: '#2ecc71' }, // Color verde para la opción correcta
})

export default Act5D
