import { useState, useEffect } from 'react'
import {
    View,
    Image,
    Text,
    ImageBackground,
    TouchableOpacity,
    StyleSheet,
} from 'react-native'
import * as ScreenOrientation from 'expo-screen-orientation'
import { BlurView } from 'expo-blur'
import * as Animatable from 'react-native-animatable'
import LottieView from 'lottie-react-native'
import * as Speech from 'expo-speech'
import styles from './componentes3a/styles'
import { imagenes, celebracion, animaciones } from './componentes3a/assets'
import Juego from './componentes3a/Juego'
import { RP } from '../../../../utils/constants/routes.constants'

const MAX_ERRORES = 10;
const TITULO = "Actividad 3: Juntando correspondientes"; 
//Descripcion es texto que se reproduce al iniciar.

// region COMPONENTE
const Act3A = ({ navigation }) => {
    const [nivelSuperado, setNivelSuperado] = useState(false)
    const [puntaje, setPuntaje] = useState(0)
    const [errores, setErrores] = useState(0)
    const [textMessage, setTextMessage] = useState('')
    const [estampillasAmarillas, setEstampillasAmarillas] = useState(0)
    const [estampillasAzules, setEstampillasAzules] = useState(0)
    const [estampillasMoradas, setEstampillasMoradas] = useState(0)

    useEffect(() => {
        navigation.setOptions({
            headerShown: false,
        })
        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE)
        return () => {
            ScreenOrientation.unlockAsync()
        }
    }, [])

    useEffect(() => {
        if (errores % 4 === 0) mostrarMensaje('¡Intentemos de nuevo!', 2000)
        if (errores >= MAX_ERRORES) {
            resetGame()
        }
    }, [errores])

    const resetGame = () => {
        setPuntaje(0)
        setErrores(0)
        setEstampillasAmarillas(0)
        setEstampillasAzules(0)
        setEstampillasMoradas(0)
    }

    //region VOZ
    const mostrarMensaje = (mensaje, time) => {
        setTextMessage(mensaje)
        Speech.speak(mensaje, {
            language: 'es-ES',
            pitch: 1.0,
            rate: 1.0,
        })
        setTimeout(() => {
            setTextMessage('')
        }, time)
    }

    // region PANTALLA
    return (
        <ImageBackground source={imagenes.fondo} style={styles.pantalla}>
            {nivelSuperado ? (
                <View style={StyleSheet.absoluteFill}>
                    <TouchableOpacity
                        style={StyleSheet.absoluteFill}
                        onPress={() => navigation.navigate(RP.actividad4A)}
                    >
                        <BlurView intensity={180} style={StyleSheet.absoluteFill}>
                            <LottieView
                                source={celebracion}
                                autoPlay
                                loop
                                style={styles.lottie}
                            />
                            <Animatable.Text
                                animation={'rubberBand'}
                                duration={2000}
                                iterationCount={2}
                                style={styles.floatingText}
                            >
                                ¡Felicidades lo Lograste !
                            </Animatable.Text>
                        </BlurView>
                    </TouchableOpacity>
                </View>
            ) : (
                <>
                    <View style={{ marginLeft: 40, alignSelf: 'flex-start' }}>
                        <Text style={styles.instructions1}>{TITULO}</Text>
                    </View>
                    <View style={styles.innerContainer}>
                        {/* CONTENDEOR DEL JUEGO */}
                        {textMessage && (
                            <View style={styles.contenedorBocina}>
                                <Image
                                    style={styles.bocina}
                                    source={imagenes.bocina}
                                />
                                <Text style={styles.bocinaText}>{textMessage}</Text>
                            </View>
                        )}

                        {/* JUEGO */}
                        <View style={styles.contenedorActividad}>
                            {errores < MAX_ERRORES && (
                                <Juego
                                    aumentarPuntaje={() => setPuntaje(puntaje + 1)}
                                    aumentarErrores={() => setErrores(errores + 1)}
                                    aumentarEstampillasAmarillas={() =>
                                        setEstampillasAmarillas(
                                            estampillasAmarillas + 1
                                        )
                                    }
                                    aumentarEstampillasAzules={() =>
                                        setEstampillasAzules(estampillasAzules + 1)
                                    }
                                    aumentarEstampillasMoradas={() =>
                                        setEstampillasMoradas(estampillasMoradas + 1)
                                    }
                                    setNivelSuperado={() => setNivelSuperado(true)}
                                    mostrarMensaje={mostrarMensaje}
                                />
                            )}
                        </View>

                        {/* PUNTUACIÓN*/}
                        <BlurView intensity={200} style={styles.blurPuntaje}>
                            <View>
                                <TouchableOpacity
                                    onPress={() => {
                                        navigation.navigate(RP.association.four)
                                    }}
                                >
                                    <Text style={styles.txtpuntaje}>PUNTAJE</Text>
                                </TouchableOpacity>
                            </View>
                            <View style={styles.viewScore}>
                                <Text style={{ fontSize: 40 }}>{puntaje}</Text>
                            </View>

                            {/* ESTAMPILLAS */}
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
                                    Intentos{' '}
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
            {/* <View style={{ alignSelf: "flex-end" }}>
        <TouchableOpacity
          style={styles.cajaBoton}
          onPress={() => navigation.navigate("Actividad3")}
        >
          <Text style={styles.TextoBoton}>--►</Text>
        </TouchableOpacity>
      </View> */}
        </ImageBackground>
    )
}

export default Act3A
