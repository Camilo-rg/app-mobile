import { useState, useRef, useEffect } from 'react'
import { levelImages } from './assets'

export const useGameLogic = () => {
  const [droppedItems, setDroppedItems] = useState({})
  const [score, setScore] = useState(0)
  const [currentLevel, setCurrentLevel] = useState(1)
  const [completedPairs, setCompletedPairs] = useState(0)
  const [totalCompletedPairs, setTotalCompletedPairs] = useState(0)
  const [gameCompleted, setGameCompleted] = useState(false)
  const dropZonesRef = useRef([])

  const levelConfig = {
    1: { pairs: 2, pointsPerPair: 10 },
    2: { pairs: 4, pointsPerPair: 15 },
    3: { pairs: 6, pointsPerPair: 20 },
  }

  const getStampCounts = totalPairs => {
    return {
      amarilla: totalPairs >= 2 ? 1 : 0, // Se gana al completar las primeras 2 parejas
      azul: totalPairs >= 6 ? 1 : 0, // Se gana al completar las primeras 6 parejas (2+4)
      morada: totalPairs >= 12 ? 1 : 0, // Se gana al completar las primeras 12 parejas (2+4+6)
    }
  }

  // calcu puntaje por estampillas
  const calculateScore = totalPairs => {
    const stamps = getStampCounts(totalPairs)
    return stamps.amarilla + stamps.azul + stamps.morada
  }

  //obtener img de lvl actual
  const getCurrentLevelImages = () => {
    return levelImages[currentLevel] || levelImages[1]
  }

  const handleDrop = (draggedItem, dropPosition) => {
    return Object.values(dropZonesRef.current).some(zone => {
      if (zone?.type === draggedItem.type) {
        const isWithinZone =
          dropPosition.x >= zone.x &&
          dropPosition.x <= zone.x + zone.width &&
          dropPosition.y >= zone.y &&
          dropPosition.y <= zone.y + zone.height

        if (isWithinZone) {
          setDroppedItems(prev => ({ ...prev, [zone.id]: draggedItem }))
          setCompletedPairs(prev => prev + 1)
          setTotalCompletedPairs(prev => {
            const newTotal = prev + 1
            setScore(calculateScore(newTotal))
            return newTotal
          })
          return true
        }
      }
      return false
    })
  }

  // detecta lvl completado
  useEffect(() => {
    const requiredPairs = levelConfig[currentLevel].pairs

    if (completedPairs === requiredPairs && completedPairs > 0) {
      // Nivel completado, avanzar al siguiente después de una pausa
      setTimeout(() => {
        if (currentLevel < 3) {
          // Limpiar pantalla y avanzar nivel
          setDroppedItems({})
          setCompletedPairs(0)
          setCurrentLevel(prev => prev + 1)
          dropZonesRef.current = [] // Limpiar referencias
        } else {
          setGameCompleted(true) // Juego completado
        }
      }, 1500) // Pausa de 1.5seg
    }
  }, [completedPairs, currentLevel])

  const onDropZoneLayout = (event, img) => {
    // Umeasure para obtener coordenadas absolutas
    event.target.measure((fx, fy, width, height, px, py) => {
      dropZonesRef.current[img.id] = {
        id: img.id,
        type: img.type,
        x: px,
        y: py,
        width,
        height,
      }
    })
  }

  // reini el juego
  const resetGame = () => {
    setDroppedItems({})
    setScore(0)
    setCurrentLevel(1)
    setCompletedPairs(0)
    setTotalCompletedPairs(0)
    setGameCompleted(false)
    dropZonesRef.current = [] // Limpiar referencias
  }

  const currentImages = getCurrentLevelImages() // Obtener imágenes del nivel actual
  const stampCounts = getStampCounts(totalCompletedPairs) // Obtener conteo de estampillas

  return {
    // Estados
    droppedItems,
    score,
    currentLevel,
    completedPairs,
    totalCompletedPairs,
    gameCompleted,
    currentImages,
    stampCounts,

    // Referencias
    dropZonesRef,

    // Configuración
    levelConfig,

    // Funciones
    handleDrop,
    onDropZoneLayout,
    resetGame,
    getStampCounts,
    calculateScore,
    getCurrentLevelImages,
  }
}
