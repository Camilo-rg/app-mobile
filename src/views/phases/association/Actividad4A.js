import React, { useRef, useState, useEffect } from 'react'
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
    Dimensions,
    Alert,
} from 'react-native'
import { useFonts } from 'expo-font'
import * as ScreenOrientation from 'expo-screen-orientation'
import { BlurView } from 'expo-blur'
import * as Animatable from 'react-native-animatable'
import { RP } from '../../../utils/constants/routes.constants'
import { useNavigationBuilder } from '@react-navigation/native'

const DragAndDropImage = ({ image, onDrop, isActive }) => {
    const position = useRef(new Animated.ValueXY()).current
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
                    position.setValue({ x: 0, y: 0 })
                }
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
                    const elementPosition = { x: absoluteX, y: absoluteY }
                    const result = onDrop(elementPosition, image)
                    if (
                        result === 'Incorrecto' ||
                        result === 'Correcto (Nivel 1-4)'
                    ) {
                        // Animar la imagen de vuelta a su posición inicial
                        Animated.spring(position, {
                            toValue: { x: 0, y: 0 }, // Volver a la posición inicial
                            useNativeDriver: false,
                        }).start()
                    }
                }
            },
        })
    ).current

    return (
        <Animated.View
            {...(isActive ? panResponder.panHandlers : {})}
            style={[
                position.getLayout(),
                styles.draggableImage,
                !isActive && styles.disabled,
            ]}
        >
            <Image style={styles.image} source={image.source} />
        </Animated.View>
    )
}

const Act4A = ({ navigation }) => {
    const [fontsLoaded] = useFonts({
        Akaju: require('../../../assets/fonts/Akaju.otf'),
        Ocean: require('../../../assets/fonts/SuperOcean.ttf'),
    })

    // Arreglo que contiene las mezclas de colores disponibles en la actividad
    const mixes = [
        {
            name: 'rojoamarillo',
            image: require('../../../assets/ActImg/rojoamarillo.png'),
        },
        {
            name: 'blancorojo',
            image: require('../../../assets/ActImg/blancorojo.png'),
        },
        {
            name: 'negroblanco',
            image: require('../../../assets/ActImg/negroblanco.png'),
        },
        {
            name: 'azulrojo',
            image: require('../../../assets/ActImg/azulrojo.png'),
        },
        {
            name: 'azulamarillo',
            image: require('../../../assets/ActImg/azulamarillo.png'),
        },
    ]

    // Array de objetos que contiene las imágenes disponibles para arrastrar
    const imageUrls = [
        {
            name: 'Act9-gris',
            source: require('../../../assets/ActImg/Act9-gris.png'),
        },
        {
            name: 'Act9-morado',
            source: require('../../../assets/ActImg/Act9-morado.png'),
        },
        {
            name: 'Act9-naranja',
            source: require('../../../assets/ActImg/Act9-naranja.png'),
        },
        {
            name: 'Act9-rosa',
            source: require('../../../assets/ActImg/Act9-rosa.png'),
        },
        {
            name: 'Act9-verde',
            source: require('../../../assets/ActImg/Act9-verde.png'),
        },
        // ... Añadir más imágenes si es necesario
    ]

    // Objeto que define las combinaciones correctas entre mezclas y sus imágenes resultantes
    const correctCombinations = {
        rojoamarillo: 'Act9-naranja',
        blancorojo: 'Act9-rosa',
        negroblanco: 'Act9-gris',
        azulrojo: 'Act9-morado',
        azulamarillo: 'Act9-verde',
    }

    // Referencias para cada mezcla de colores (dropZones específicas)
    const rojoamarilloRef = useRef() // Ref para la mezcla rojo-amarillo
    const blancorojoRef = useRef() // Ref para la mezcla blanco-rojo
    const negroblancoRef = useRef() // Ref para la mezcla negro-blanco
    const azulrojoRef = useRef() // Ref para la mezcla azul-rojo
    const azulamarilloRef = useRef() // Ref para la mezcla azul-amarillo

    // Objeto que agrupa todas las referencias de mezclas
    const mixRefs = {
        rojoamarillo: rojoamarilloRef,
        blancorojo: blancorojoRef,
        negroblanco: negroblancoRef,
        azulrojo: azulrojoRef,
        azulamarillo: azulamarilloRef,
    }

    // Estados para gestionar las zonas de drop de las combinaciones de colores
    const [dropZones, setDropZones] = useState({}) // Almacena las coordenadas de las zonas de drop
    const dropZonesRef = useRef({}) // Referencia para acceder a dropZones de manera persistente

    // Estado para rastrear las imágenes que han sido colocadas correctamente
    const [correctlyPlacedImages, setCorrectlyPlacedImages] = useState([])
    const correctlyPlacedImagesRef = useRef(correctlyPlacedImages) // Referencia para acceder a correctlyPlacedImages

    // Estados para controlar la visualización de las estampillas obtenidas
    const [yellowStamp, setYellowStamp] = useState(false) // Estampilla amarilla
    const [blueStamp, setBlueStamp] = useState(false) // Estampilla azul
    const [purpleStamp, setPurpleStamp] = useState(false) // Estampilla morada

    const [gameProgress, setGameProgress] = useState({
        score: 0,
        level: 1,
        stamps: {
            yellow: false,
            blue: false,
            purple: false,
        },
        unsolvedCombinations: [...mixes],
        currentCombination: null,
        previousCombination: null,
        completedImages: [],
        completedCombinations: [],
        errorCount: 0,
        gameCompleted: false,
        inactiveColors: [],
    })

    // Update the useEffect for stamps
    useEffect(() => {
        console.log(gameProgress.score, gameProgress.level)
        const { score } = gameProgress

        const updatedStamps = {
            yellow: score >= 1,
            blue: score >= 3,
            purple: score >= 5,
        }

        setGameProgress(prev => ({
            ...prev,
            stamps: updatedStamps,
        }))
    }, [gameProgress.score])

    // useEffect para actualizar la referencia de dropZones cada vez que cambia dropZones
    useEffect(() => {
        dropZonesRef.current = dropZones
    }, [dropZones])

    // useEffect para actualizar la referencia de correctlyPlacedImages cada vez que cambia correctlyPlacedImages
    useEffect(() => {
        correctlyPlacedImagesRef.current = correctlyPlacedImages
    }, [correctlyPlacedImages])

    // useEffect para configurar la orientación de pantalla y opciones de navegación al montar el componente
    useEffect(() => {
        navigation.setOptions({
            headerShown: false,
        })
        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE)

        return () => {
            ScreenOrientation.unlockAsync()
        }
    }, [])

    // useEffect para actualizar las estampillas obtenidas basado en el puntaje
    useEffect(() => {
        const { yellow, blue, purple } = gameProgress.stamps

        setYellowStamp(yellow)
        setBlueStamp(blue)
        setPurpleStamp(purple)
    }, [gameProgress.stamps])

    useEffect(() => {
        const initializeFirstCombination = async () => {
            if (
                gameProgress.level >= 1 &&
                gameProgress.level <= 4 &&
                !gameProgress.currentCombination
            ) {
                if (gameProgress.unsolvedCombinations.length > 0) {
                    const randomIndex = Math.floor(
                        Math.random() * gameProgress.unsolvedCombinations.length
                    )
                    const combination =
                        gameProgress.unsolvedCombinations[randomIndex]

                    setGameProgress(prev => ({
                        ...prev,
                        currentCombination: combination,
                        dropZones: {},
                    }))

                    // Single initial delay
                    await new Promise(resolve => setTimeout(resolve, 1000))

                    if (combination && mixRefs[combination.name]?.current) {
                        await measureDropZone(combination.name)
                    }
                }
            }
        }

        initializeFirstCombination()
    }, [gameProgress.level])

    /**
     * Función para medir las dimensiones y posición de una zona de drop específica.
     * @param {string} name - Nombre de la mezcla de colores.
     */
    const measureDropZone = async name => {
        console.log('Iniciando medición para:', name)
        let attempts = 0
        const maxAttempts = 5

        while (attempts < maxAttempts) {
            console.log(`Intento ${attempts + 1} de medición para ${name}`)

            const result = await new Promise(resolve => {
                const measurementTimeout = setTimeout(() => {
                    resolve({ success: false, error: 'timeout' })
                }, 500)

                mixRefs[name].current?.measure(
                    (x, y, width, height, pageX, pageY) => {
                        clearTimeout(measurementTimeout)
                        if (pageX > 0 && pageY > 0 && width > 0 && height > 0) {
                            resolve({
                                success: true,
                                measurements: { pageX, pageY, width, height },
                            })
                        } else {
                            resolve({
                                success: false,
                                error: 'invalid measurements',
                            })
                        }
                    }
                )
            })

            if (result.success) {
                const { pageX, pageY, width, height } = result.measurements
                const margin = 50
                const dropZone = {
                    x: pageX,
                    y: pageY,
                    width: width + margin,
                    height,
                }

                if (dropZone.x > 0 && dropZone.y > 0) {
                    if (gameProgress.level < 5) {
                        setDropZones({ [name]: dropZone })
                        dropZonesRef.current = { [name]: dropZone }
                    } else {
                        setDropZones(prevState => ({
                            ...prevState,
                            [name]: dropZone,
                        }))
                        dropZonesRef.current = {
                            ...dropZonesRef.current,
                            [name]: dropZone,
                        }
                    }
                    console.log(
                        `Medición exitosa de ${name} en intento ${attempts + 1}`,
                        dropZone
                    )
                    return true
                }
            }

            attempts++
            if (attempts < maxAttempts) {
                await new Promise(resolve => setTimeout(resolve, 500))
            }
        }

        console.error(`Error al medir ${name} después de ${maxAttempts} intentos`)
        return false
    }

    // useEffect modificado
    useEffect(() => {
        const timeoutId = setTimeout(() => {
            if (
                gameProgress.level >= 1 &&
                gameProgress.level <= 4 &&
                gameProgress.currentCombination
            ) {
                if (mixRefs[gameProgress.currentCombination.name]?.current) {
                    // Limpiar zonas anteriores antes de medir la nueva
                    setDropZones({})
                    dropZonesRef.current = {}
                    measureDropZone(gameProgress.currentCombination.name)
                }
            } else if (gameProgress.level === 5) {
                mixes.forEach(mix => {
                    if (mixRefs[mix.name]?.current) {
                        measureDropZone(mix.name)
                    }
                })
            }
        }, 1000)

        return () => clearTimeout(timeoutId)
    }, [gameProgress.level, gameProgress.currentCombination])

    if (!fontsLoaded) {
        return null
    }

    const animaciones = {
        animation: 'rotate',
        duration: 3000,
        easing: 'linear',
        iterationCount: 'infinite',
    }

    /**
     * Función para verificar si la posición del elemento arrastrado está dentro de la zona de drop correcta.
     * @param {Object} dropZone - Coordenadas y dimensiones de la zona de drop.
     * @param {Object} elementPosition - Posición X e Y del elemento arrastrado.
     * @returns {boolean} - Retorna true si la posición está dentro de la zona, de lo contrario false.
     */
    const isDropInCorrectZone = (dropZone, elementPosition) => {
        if (!dropZone) {
            console.log('Error: dropZone is undefined.')
            return false // Retorna false si no se define la zona de drop
        }
        console.log('drop zone', dropZone)

        const { height, width, x, y } = dropZone // Desestructura las propiedades de dropZone
        const elementX = Math.round(elementPosition.x) // Redondea la posición X del elemento
        const elementY = Math.round(elementPosition.y) // Redondea la posición Y del elemento

        // Verifica si la posición X está dentro del rango de la zona de drop
        const isXInRange = elementX >= x && elementX <= x + width
        // Verifica si la posición Y está dentro del rango de la zona de drop
        const isYInRange = elementY >= y && elementY <= y + height

        return isXInRange && isYInRange // Retorna true si ambas condiciones son verdaderas
    }

    /**
     * Función que maneja el evento de soltar una imagen en una zona de drop.
     * @param {Object} elementPosition - Posición X e Y del elemento arrastrado.
     * @param {Object} image - Objeto de la imagen que se está arrastrando.
     * @returns {string} - Retorna el resultado de la operación ('Correcto', 'Incorrecto' o 'Ya colocado').
     */

    //region handleDrop
    const handleDrop = (elementPosition, image) => {
        let resultMessage = ''
        setGameProgress(prev => {
            const isLevelOne4 = prev.level >= 1 && prev.level <= 4
            const isLevel5 = prev.level === 5

            if (isLevelOne4 && prev.currentCombination) {
                const dropZoneName = prev.currentCombination.name
                const dropZone = dropZonesRef.current[dropZoneName]
                const expectedImageName = correctCombinations[dropZoneName]

                const isCorrectZone = isDropInCorrectZone(dropZone, elementPosition)

                if (isCorrectZone && expectedImageName === image.name) {
                    resultMessage = 'Correcto (Nivel 1-4)'
                    Alert.alert(
                        '¡Bien hecho!',
                        `Has colocado correctamente "${dropZoneName}".`
                    )

                    // Select new combination logic
                    const remainingCombinations = prev.unsolvedCombinations.filter(
                        c => c.name !== dropZoneName
                    )
                    const newCombination =
                        remainingCombinations.length > 0
                            ? remainingCombinations[
                                  Math.floor(
                                      Math.random() * remainingCombinations.length
                                  )
                              ]
                            : null

                    return {
                        ...prev,
                        score: prev.score + 1,
                        completedImages: [...prev.completedImages, image.name],
                        unsolvedCombinations: remainingCombinations,
                        currentCombination: newCombination,
                        previousCombination: prev.currentCombination,
                        errorCount: 0,
                        level: prev.level + 1,
                    }
                } else {
                    resultMessage = 'Incorrecto'
                    const newErrorCount = prev.errorCount + 1
                    if (newErrorCount < 3) {
                        Alert.alert(
                            'Inténtalo de nuevo',
                            `No es la combinación correcta. ¡Tienes ${
                                3 - newErrorCount
                            } intento(s) restante(s)!`
                        )
                        return { ...prev, errorCount: newErrorCount }
                    } else {
                        Alert.alert(
                            'Cambio de combinación',
                            'Has alcanzado el número máximo de errores. Cambiamos la combinación.'
                        )

                        const remainingCombinations = prev.unsolvedCombinations
                        const newCombination =
                            remainingCombinations.length > 1
                                ? remainingCombinations.filter(
                                      c => c.name !== prev.currentCombination.name
                                  )[
                                      Math.floor(
                                          Math.random() *
                                              (remainingCombinations.length - 1)
                                      )
                                  ]
                                : prev.currentCombination

                        return {
                            ...prev,
                            errorCount: 0,
                            currentCombination: newCombination,
                            previousCombination: prev.currentCombination,
                            level: newCombination ? prev.level : 5,
                        }
                    }
                }
            } else if (isLevel5) {
                // Level 5 logic remains similar
                const dropZoneName = Object.keys(correctCombinations).find(
                    key => correctCombinations[key] === image.name
                )
                const dropZone = dropZonesRef.current[dropZoneName]
                const isCorrectZone = isDropInCorrectZone(dropZone, elementPosition)

                if (isCorrectZone) {
                    if (!prev.completedCombinations.includes(dropZoneName)) {
                        Alert.alert(
                            '¡Bien hecho!',
                            `Has colocado correctamente "${dropZoneName}".`
                        )
                        resultMessage = 'Correcto'
                        const updatedCompletedCombinations = [
                            ...prev.completedCombinations,
                            dropZoneName,
                        ]
                        const updatedInactiveColors = [
                            ...prev.inactiveColors,
                            dropZoneName,
                        ]

                        // Verificar si todas las combinaciones han sido resueltas
                        const allCompleted =
                            updatedCompletedCombinations.length === mixes.length

                        if (allCompleted) {
                            Alert.alert(
                                '¡Felicidades!',
                                'Has completado todas las combinaciones del nivel 5.'
                            )

                            return {
                                ...prev,
                                score: prev.score + 1,
                                completedCombinations: updatedCompletedCombinations,
                                gameCompleted: true, // Puedes usar este flag para finalizar el juego
                            }
                        } else {
                            return {
                                ...prev,
                                completedCombinations: updatedCompletedCombinations,
                                inactiveColors: updatedInactiveColors,
                            }
                        }
                    } else {
                        Alert.alert('Esta combinación ya ha sido resuelta.')
                        resultMessage = 'Ya Resuelta'
                        return prev
                    }
                } else {
                    Alert.alert(
                        'Inténtalo de nuevo',
                        'No es la combinación correcta.'
                    )
                    resultMessage = 'Incorrecto'
                    return prev
                }
            }
        })
        return resultMessage // Retorna el resultado
    }

    //region PANTALLA
    return (
        <ImageBackground
            source={require('../../../assets/Actfondos/wallpaper4.png')}
            style={styles.container}
        >
            <View style={{ marginLeft: 40, alignSelf: 'flex-start' }}>
                <Text style={styles.instructions1}>
                    Actividad 4: Experiencias Coloridas
                </Text>
            </View>
            <View style={styles.innerContainer}>
                <View style={styles.contenedorActividad}>
                    <View style={styles.viewInstru2}>
                        <View style={{ flex: 0.2, marginTop: 20 }}>
                            <ImageBackground
                                source={require('../../../assets/bocina.png')}
                                style={styles.imageBocina}
                            ></ImageBackground>
                        </View>
                        <View style={{ borderWidth: 1, flex: 0.5 }}>
                            <Text style={{ fontWeight: 'bold', marginLeft: 5 }}>
                                Despues de usar colores o pinturas, deberas colocar
                                al frente de las combinaciones de colores, los
                                resultados correspondientes.
                            </Text>
                        </View>
                    </View>
                    {/* ... */}
                    <View style={{ flex: 1 }}>
                        {gameProgress.level >= 1 &&
                            gameProgress.level <= 4 &&
                            gameProgress.currentCombination && (
                                <View
                                    key={`${
                                        gameProgress.currentCombination.name
                                    }-${Date.now()}`}
                                    style={[
                                        styles.viewImgs,
                                        {
                                            opacity: 1,
                                            pointerEvents: 'auto',
                                        },
                                        styles.combinationContainer,
                                    ]}
                                    isActive={true}
                                >
                                    <Image
                                        source={
                                            gameProgress.currentCombination.image
                                        }
                                        style={styles.imagActivi}
                                    />
                                    <View
                                        ref={ref => {
                                            if (
                                                gameProgress.currentCombination?.name
                                            ) {
                                                mixRefs[
                                                    gameProgress.currentCombination.name
                                                ].current = ref
                                            }
                                        }}
                                        style={styles.dropZoneSquare}
                                    />
                                </View>
                            )}
                        {gameProgress.level === 5 && (
                            <>
                                {mixes.map((mix, index) => (
                                    <View
                                        key={mix.name}
                                        style={[
                                            styles.viewImgs,
                                            {
                                                opacity: 1,
                                                pointerEvents: 'auto',
                                                margin: 10, // Añade un margen para separación
                                            },
                                            styles.combinationContainer,
                                        ]}
                                    >
                                        <Image
                                            source={mix.image}
                                            style={styles.imagActivi}
                                        />
                                        <View
                                            ref={ref => {
                                                mixRefs[mix.name].current = ref
                                            }}
                                            style={styles.dropZoneSquare}
                                        />
                                    </View>
                                ))}
                            </>
                        )}
                    </View>
                    {/* ... */}
                    <View style={styles.viewColor}>
                        {imageUrls.map((image, index) => {
                            const dropZoneName = Object.keys(
                                correctCombinations
                            ).find(key => correctCombinations[key] === image.name)

                            const isActive =
                                gameProgress.level !== 5 ||
                                !gameProgress.inactiveColors.includes(dropZoneName)

                            return (
                                <DragAndDropImage
                                    key={index}
                                    image={image}
                                    onDrop={handleDrop}
                                    isActive={isActive}
                                />
                            )
                        })}
                    </View>
                </View>
                <BlurView intensity={200} style={styles.blurPuntaje}>
                    <View>
                    <TouchableOpacity
                    onPress={() => {
                    navigation.navigate(RP.phases)
                    }}
                    >
                <Text style={styles.txtpuntaje}>PUNTAJE</Text>
                </TouchableOpacity>
                    </View>
                    <View style={styles.viewScore}>
                        <Text style={{ fontSize: 40 }}>{gameProgress.score}</Text>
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
                            <Text style={styles.txtPuntajeInterno}>
                                {yellowStamp ? 1 : 0}
                            </Text>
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
                            <Text style={styles.txtPuntajeInterno}>
                                {blueStamp ? 1 : 0}
                            </Text>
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
                            <Text style={styles.txtPuntajeInterno}>
                                {purpleStamp ? 1 : 0}
                            </Text>
                        </View>
                    </View>
                </BlurView>
            </View>
            {/* <View style={{ alignSelf: 'flex-end' }}>
                <TouchableOpacity
                    style={styles.cajaBoton}
                    onPress={() => {
                        navigation.navigate(RP.actividad5A)
                    }}
                >
                    <Text style={styles.TextoBoton}>--►</Text>
                </TouchableOpacity>
            </View> */}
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
        color: '#00bfff',
        textAlign: 'left',
        textShadowColor: 'rgba(0, 0, 0, 0.2)',
        textShadowOffset: { width: 1, height: 2 },
        textShadowRadius: 10,
    },
    viewInstru2: {
        flex: 0.5,
        alignItems: 'center',
    },
    imageBocina: {
        width: 40,
        height: 40,
        resizeMode: 'contain',
        marginStart: 10,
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
        fontSize: 22,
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
    imagActivi: {
        width: 250,
        height: 70,
        resizeMode: 'contain',
    },
    viewImgs: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    combinationContainer: {
        flexDirection: 'row', // Alinea imagen y cuadrado en fila
        alignItems: 'center',
    },
    image: {
        width: 60,
        height: 60,
        resizeMode: 'contain',
    },
    viewColor: {
        borderWidth: 3,
        flex: 0.3,
        alignItems: 'center',
        borderRadius: 20,
        margin: 10,
        marginLeft: 40,
    },
    activeColor: {
        opacity: 0.99, // Reducir opacidad para indicar que está completada
    },
    dropZoneSquare: {
        width: 60, // Tamaño del cuadrado
        height: 60,
        borderWidth: 2,
        borderColor: 'black',
    },
})

export default Act4A
