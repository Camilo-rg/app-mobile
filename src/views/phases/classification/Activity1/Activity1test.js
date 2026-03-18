import React, { useRef, useState, useEffect, useCallback, memo } from 'react'
import {
  View,
  Image,
  Text,
  PanResponder,
  StyleSheet,
  Dimensions,
  ImageBackground,
  TouchableOpacity,
} from 'react-native'
import * as Speech from 'expo-speech'
import { BlurView } from 'expo-blur'

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window')

const GAME_CONFIG = {
  levels: [
    { category: 'Partes Cuerpo', maxCorrects: 3, speed: 3 },
    { category: 'Emociones', maxCorrects: 3, speed: 4 },
    { category: 'Transporte', maxCorrects: 3, speed: 5 },
  ],
  objects: [
    {
      id: 1,
      category: 'Partes Cuerpo',
      image: require('../../../../assets/ActImg/hand.png'),
    },
    {
      id: 2,
      category: 'Partes Cuerpo',
      image: require('../../../../assets/ActImg/ear.png'),
    },
    {
      id: 3,
      category: 'Partes Cuerpo',
      image: require('../../../../assets/ActImg/eye.png'),
    },
    {
      id: 4,
      category: 'Partes Cuerpo',
      image: require('../../../../assets/ActImg/nose.png'),
    },
    {
      id: 5,
      category: 'Partes Cuerpo',
      image: require('../../../../assets/ActImg/lips.png'),
    },
    {
      id: 6,
      category: 'Emociones',
      image: require('../../../../assets/ActImg/happy.png'),
    },
    {
      id: 7,
      category: 'Emociones',
      image: require('../../../../assets/ActImg/angry.png'),
    },
    {
      id: 8,
      category: 'Emociones',
      image: require('../../../../assets/ActImg/sad.png'),
    },
    {
      id: 9,
      category: 'Emociones',
      image: require('../../../../assets/ActImg/surprised.png'),
    },
    {
      id: 10,
      category: 'Emociones',
      image: require('../../../../assets/ActImg/love.png'),
    },
    {
      id: 11,
      category: 'Transporte',
      image: require('../../../../assets/ActImg/bike.png'),
    },
    {
      id: 12,
      category: 'Transporte',
      image: require('../../../../assets/ActImg/bycicle.png'),
    },
    {
      id: 13,
      category: 'Transporte',
      image: require('../../../../assets/ActImg/car.png'),
    },
    {
      id: 14,
      category: 'Transporte',
      image: require('../../../../assets/ActImg/boat.png'),
    },
    {
      id: 15,
      category: 'Transporte',
      image: require('../../../../assets/ActImg/plane.png'),
    },
  ],
}

const BuildBagCatchingGame = ({ navigation }) => {
  const [levelIdx, setLevelIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [errors, setErrors] = useState(0)
  const [elementsInScreen, setElementsInScreen] = useState([])
  const [isFinished, setIsFinished] = useState(false)

  // Posición visual (Estado) y Posición real para colisiones (Ref)
  const [visualBagX, setVisualBagX] = useState(SCREEN_WIDTH / 2 - 50)
  const bagXRef = useRef(SCREEN_WIDTH / 2 - 50)

  const isMounted = useRef(true)
  const animFrame = useRef(null)
  const spawnTimer = useRef(null)
  const currentLevel = GAME_CONFIG.levels[levelIdx]

  const speak = msg => {
    Speech.stop()
    Speech.speak(msg, { language: 'es-ES', rate: 1.0 })
  }

  // --- MOTOR DE COLISIONES CORREGIDO ---
  const checkCollisions = items => {
    const bagY = SCREEN_HEIGHT - 180 // Altura fija de la bolsa
    const currentBagX = bagXRef.current

    let collisionDetected = false
    let collidedItem = null

    const remainingItems = items.filter(obj => {
      // Hitbox: El objeto debe estar dentro del ancho de la bolsa y haber bajado lo suficiente
      const isWithinX = obj.x + 40 > currentBagX && obj.x < currentBagX + 60
      const isWithinY = obj.y + 50 > bagY && obj.y < bagY + 40

      if (isWithinX && isWithinY) {
        collisionDetected = true
        collidedItem = obj
        return false // Eliminar del array
      }
      return obj.y < SCREEN_HEIGHT // Eliminar si se salió de la pantalla
    })

    if (collisionDetected && collidedItem) {
      handleCollisionResult(collidedItem.category === currentLevel.category)
    }

    return remainingItems
  }

  const handleCollisionResult = isCorrect => {
    if (isCorrect) {
      setScore(s => {
        const newScore = s + 1
        if (newScore >= currentLevel.maxCorrects) {
          setTimeout(handleLevelUp, 10)
        } else {
          speak('¡Eso!')
        }
        return newScore
      })
    } else {
      setErrors(e => {
        const newErrors = e + 1
        speak('No')
        if (newErrors >= 3) setTimeout(handleLevelDown, 10)
        return newErrors
      })
    }
  }

  const handleLevelUp = () => {
    if (levelIdx < GAME_CONFIG.levels.length - 1) {
      setLevelIdx(v => v + 1)
      setScore(0)
      setErrors(0)
      setElementsInScreen([])
      speak(`Bien. Ahora busca: ${GAME_CONFIG.levels[levelIdx + 1].category}`)
    } else {
      setIsFinished(true)
    }
  }

  const handleLevelDown = () => {
    setErrors(0)
    setScore(0)
    setElementsInScreen([])
    if (levelIdx > 0) setLevelIdx(v => v - 1)
  }

  // --- GAME LOOP ---
  useEffect(() => {
    const update = () => {
      if (!isMounted.current || isFinished) return

      setElementsInScreen(prev => {
        // Mover objetos hacia abajo
        const moved = prev.map(o => ({ ...o, y: o.y + currentLevel.speed }))
        // Filtrar colisiones y fuera de pantalla
        return checkCollisions(moved)
      })

      animFrame.current = requestAnimationFrame(update)
    }

    animFrame.current = requestAnimationFrame(update)
    return () => cancelAnimationFrame(animFrame.current)
  }, [levelIdx, isFinished])

  // --- SPAWNER (Máximo 3) ---
  useEffect(() => {
    const spawn = () => {
      if (!isMounted.current || isFinished) return

      setElementsInScreen(prev => {
        if (prev.length < 3) {
          const randomObj =
            GAME_CONFIG.objects[
              Math.floor(Math.random() * GAME_CONFIG.objects.length)
            ]
          return [
            ...prev,
            {
              id: Math.random().toString(),
              ...randomObj,
              x: Math.random() * (SCREEN_WIDTH - 80),
              y: -80,
            },
          ]
        }
        return prev
      })
      spawnTimer.current = setTimeout(spawn, 2000)
    }

    spawn()
    return () => clearTimeout(spawnTimer.current)
  }, [levelIdx, isFinished])

  // --- CONTROL DE MOVIMIENTO ---
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gesture) => {
        let newX = gesture.moveX - 50
        if (newX < 0) newX = 0
        if (newX > SCREEN_WIDTH - 100) newX = SCREEN_WIDTH - 100

        bagXRef.current = newX // Para colisiones (instantáneo)
        setVisualBagX(newX) // Para renderizado
      },
    }),
  ).current

  if (isFinished) {
    return (
      <View style={styles.center}>
        <Text style={styles.congratsText}>¡LO LOGRASTE!</Text>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.goBack()}>
          <Text style={styles.btnText}>CONTINUAR</Text>
        </TouchableOpacity>
      </View>
    )
  }

  return (
    <ImageBackground
      source={require('../../../../assets/Actfondos/wallpaper1.png')}
      style={styles.container}
    >
      <BlurView intensity={90} style={styles.header}>
        <Text style={styles.categoryName}>{currentLevel.category}</Text>
        <Text style={styles.statText}>
          Aciertos: {score}/{currentLevel.maxCorrects} | Errores: {errors}/3
        </Text>
      </BlurView>

      <View style={{ flex: 1 }}>
        {elementsInScreen.map(obj => (
          <View
            key={obj.id}
            style={[styles.fallingObj, { left: obj.x, top: obj.y }]}
          >
            <Image source={obj.image} style={styles.imgObj} />
          </View>
        ))}

        <View
          {...panResponder.panHandlers}
          style={[styles.bagContainer, { left: visualBagX }]}
        >
          <Image
            source={require('../../../../assets/ActImg/bag.png')}
            style={styles.imgBag}
          />
        </View>
      </View>
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingTop: 60, paddingBottom: 20, alignItems: 'center' },
  categoryName: { fontSize: 30, fontWeight: 'bold', color: '#2c3e50' },
  statText: { fontSize: 18, color: '#34495e', marginTop: 5 },
  fallingObj: { position: 'absolute' },
  imgObj: { width: 65, height: 65, resizeMode: 'contain' },
  bagContainer: { position: 'absolute', bottom: 100, width: 100, height: 100 },
  imgBag: { width: 100, height: 100, resizeMode: 'contain' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  congratsText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#27ae60',
    marginBottom: 20,
  },
  btn: { backgroundColor: '#3498db', padding: 20, borderRadius: 15 },
  btnText: { color: 'white', fontWeight: 'bold' },
})

export default memo(BuildBagCatchingGame)
