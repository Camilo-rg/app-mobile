import React, { useState, useEffect, useRef } from 'react'
import {
    View,
    Text,
    StyleSheet,
    Animated,
    PanResponder,
    Dimensions,
    Image,
} from 'react-native'

const GAME_STATES = {
    READY: 'ready',
    PLAYING: 'playing',
    FINISHED: 'finished',
}

const CATEGORIES = {
    BODY_PARTS: {
        name: 'Partes del cuerpo',
        validItems: [
            'cabeza',
            'brazo',
            'pierna',
            'mano',
            'pie',
            'ojo',
            'nariz',
            'boca',
        ],
        invalidItems: ['carro', 'tren', 'feliz', 'triste', 'enojado'],
        background: 'hospital',
    },
    EMOTIONS: {
        name: 'Emociones',
        validItems: [
            'feliz',
            'triste',
            'enojado',
            'sorprendido',
            'asustado',
            'alegre',
            'tranquilo',
            'nervioso',
        ],
        invalidItems: ['carro', 'brazo', 'pierna', 'tren', 'barco'],
        background: 'playground',
    },
    TRANSPORT: {
        name: 'Medios de transporte',
        validItems: [
            'carro',
            'tren',
            'avión',
            'barco',
            'bicicleta',
            'bus',
            'moto',
            'helicóptero',
        ],
        invalidItems: ['brazo', 'feliz', 'triste', 'pie', 'mano'],
        background: 'city',
    },
}

const Act1C = ({ navigation }) => {
    const [gameState, setGameState] = useState(GAME_STATES.READY)
    const [currentLevel, setCurrentLevel] = useState(0)
    const [score, setScore] = useState(0)
    const [errors, setErrors] = useState(0)
    const [currentCategory, setCurrentCategory] = useState(CATEGORIES.BODY_PARTS)

    const costalPosition = useRef(new Animated.ValueXY()).current
    const fallingItemPosition = useRef(new Animated.ValueXY()).current
    const fallingItem = useRef(null)

    const panResponder = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onPanResponderMove: (_, gesture) => {
                costalPosition.x.setValue(gesture.dx)
            },
            onPanResponderRelease: () => {
                Animated.spring(costalPosition.x, {
                    toValue: 0,
                    useNativeDriver: false,
                }).start()
            },
        })
    ).current

    const startGame = () => {
        setGameState(GAME_STATES.PLAYING)
        dropNewItem()
    }

    const dropNewItem = () => {
        fallingItemPosition.setValue({ x: 0, y: 0 })

        // Seleccionar item aleatorio (70% válido, 30% inválido)
        const isValid = Math.random() < 0.7
        const items = isValid
            ? currentCategory.validItems
            : currentCategory.invalidItems
        fallingItem.current = {
            name: items[Math.floor(Math.random() * items.length)],
            isValid,
        }

        // Animación de caída
        Animated.timing(fallingItemPosition.y, {
            toValue: Dimensions.get('window').height - 100,
            duration: 3000,
            useNativeDriver: false,
        }).start(({ finished }) => {
            if (finished) {
                checkCollision()
            }
        })
    }

    const checkCollision = () => {
        const costalX = costalPosition.x.__getValue()
        const itemX = fallingItemPosition.x.__getValue()

        if (Math.abs(costalX - itemX) < 50) {
            if (fallingItem.current.isValid) {
                setScore(score + 1)
                playSound('success')
            } else {
                setErrors(errors + 1)
                playSound('error')
            }
        }

        if (score >= 8 || errors >= 3) {
            finishLevel()
        } else {
            dropNewItem()
        }
    }

    const playSound = type => {
        // Implementar reproducción de sonido aquí
    }

    const finishLevel = () => {
        if (errors >= 3) {
            setGameState(GAME_STATES.FINISHED)
        } else if (currentLevel < 2) {
            setCurrentLevel(currentLevel + 1)
            setScore(0)
            setErrors(0)
            setCurrentCategory(
                currentLevel === 0 ? CATEGORIES.EMOTIONS : CATEGORIES.TRANSPORT
            )
        } else {
            setGameState(GAME_STATES.FINISHED)
        }
    }

    const getStampilla = () => {
        if (score >= 6) return 'morada'
        if (score >= 3) return 'azul'
        return 'amarilla'
    }

    return (
        <View style={styles.container}>
            <Text style={styles.categoryText}>{currentCategory.name}</Text>

            <Animated.View
                style={[
                    styles.costal,
                    {
                        transform: [{ translateX: costalPosition.x }],
                    },
                ]}
                {...panResponder.panHandlers}
            >
                <Text style={styles.costalText}>{currentCategory.name}</Text>
            </Animated.View>

            {gameState === GAME_STATES.PLAYING && (
                <Animated.View
                    style={[
                        styles.fallingItem,
                        {
                            transform: [
                                { translateX: fallingItemPosition.x },
                                { translateY: fallingItemPosition.y },
                            ],
                        },
                    ]}
                >
                    <Text>{fallingItem.current?.name}</Text>
                </Animated.View>
            )}

            <View style={styles.scoreContainer}>
                <Text>Aciertos: {score}</Text>
                <Text>Errores: {errors}</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    categoryText: {
        fontSize: 24,
        textAlign: 'center',
        marginTop: 20,
    },
    costal: {
        position: 'absolute',
        bottom: 50,
        width: 100,
        height: 120,
        backgroundColor: '#8B4513',
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    costalText: {
        color: '#fff',
        textAlign: 'center',
    },
    fallingItem: {
        position: 'absolute',
        width: 50,
        height: 50,
        backgroundColor: '#ddd',
        borderRadius: 25,
        alignItems: 'center',
        justifyContent: 'center',
    },
    scoreContainer: {
        position: 'absolute',
        top: 20,
        right: 20,
    },
})

export default Act1C
