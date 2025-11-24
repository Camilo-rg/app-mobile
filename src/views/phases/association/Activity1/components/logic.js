import { useState, useRef, useEffect } from 'react'
import { levelImages } from './assets'

export const useGameLogic = ({ numberOfAttempts, submitProgress, _idActivity }) => {
  const [startedAt, setStartedAt] = useState(new Date().toISOString()) //verificar que se reinicie cuando nivel reinicia
  const [droppedItems, setDroppedItems] = useState({})
  const [score, setScore] = useState(0)
  const [currentLevel, setCurrentLevel] = useState(1)
  const [completedPairs, setCompletedPairs] = useState(0)
  const [gameCompleted, setGameCompleted] = useState(false)
  const dropZonesRef = useRef([])
  const [errores, setErrores] = useState(0)
  const [resetkey, setResetKey] = useState(0)
  const [earnedStamps, setEarnedStamps] = useState({
    amarilla: 0,
    azul: 0,
    morada: 0,
  })

  const levelConfig = {
    1: { pairs: 2, pointsPerPair: 10 },
    2: { pairs: 4, pointsPerPair: 15 },
    3: { pairs: 6, pointsPerPair: 20 },
  }

  const getStampCounts = () => {
    return earnedStamps
  }

  // calcu puntaje por estampillas
  const calculateScore = stamps => {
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
          return true
        }
      }
      return false
    })
  }

  const handleFailedDrop = (draggedItem, dropPosition) => {
    // Solo contar error si se soltó dentro de alguna zona pero no era la correcta
    const droppedInWrongZone = Object.values(dropZonesRef.current).some(zone => {
      const isWithinZone =
        dropPosition.x >= zone.x &&
        dropPosition.x <= zone.x + zone.width &&
        dropPosition.y >= zone.y &&
        dropPosition.y <= zone.y + zone.height

      // Si está dentro de una zona pero no es del tipo correcto
      if (isWithinZone && zone.type !== draggedItem.type) {
        return true
      }
      return false
    })

    if (droppedInWrongZone) {
      setErrores(prev => {
        const newErrores = prev + 1
        console.log(`Error ${newErrores}/${numberOfAttempts}`)
        return newErrores
      })
    }
  }

  const handleMaxErrors = () => {
    if (currentLevel > 1) {
      // Retroceder al nivel anterior
      submitProgress({
        _idActivity,
        approved: false,
        numberOfErrors: errores,
        startedAt,
        endedAt: new Date().toISOString(),
        score,
      })
      const previousLevel = currentLevel - 1
      setCurrentLevel(previousLevel)

      setEarnedStamps(prev => {
        const newStamps = { ...prev }

        if (currentLevel === 3) {
          newStamps.morada = 0
          console.log('Perdiste la estampilla morada')
        } else if (currentLevel === 2) {
          newStamps.azul = 0
          console.log('Perdiste la estampilla azul')
        }

        setScore(calculateScore(newStamps))
        return newStamps
      })
      setCompletedPairs(0)
      setDroppedItems({})
      console.log(`Retrocediendo al nivel ${previousLevel}`)
    } else {
      setDroppedItems({})
      setCompletedPairs(0)
      setEarnedStamps({
        amarilla: 0,
        azul: 0,
        morada: 0,
      })
      setScore(0)
      setStartedAt(new Date().toISOString()) // Reiniciar tiempo de inicio
      submitProgress({
        _idActivity,
        approved: false,
        numberOfErrors: errores,
        startedAt,
        endedAt: new Date().toISOString(),
        score,
      })
      console.log('Tiempo inicio:', startedAt)
      console.log(
        'Inténtalo de nuevo - Reiniciando nivel 1 - Perdiste todas las estampillas'
      )
    }

    // Reiniciar contador de errores
    setErrores(0)
    dropZonesRef.current = []
    setResetKey(prev => prev + 1) //forzar re-render
  }

  // detecta lvl completado
  useEffect(() => {
    const requiredPairs = levelConfig[currentLevel].pairs
    let timeoutId = null
    if (errores >= numberOfAttempts) {
      handleMaxErrors()
    }

    if (completedPairs === requiredPairs && completedPairs > 0) {
      let finalScore = score
      setEarnedStamps(prev => {
        const newStamps = { ...prev }

        if (currentLevel === 1) {
          newStamps.amarilla = 1
          console.log('¡Ganaste la estampilla amarilla!')
        } else if (currentLevel === 2) {
          newStamps.azul = 1
          console.log('¡Ganaste la estampilla azul!')
        } else if (currentLevel === 3) {
          newStamps.morada = 1
          console.log('¡Ganaste la estampilla morada!')
        }
        finalScore = calculateScore(newStamps)
        setScore(finalScore)
        console.log('Puntaje actualizado:', finalScore)
        return newStamps
      })
      // avanza al siguiente después de una pausa
      timeoutId = setTimeout(() => {
        if (currentLevel < 3) {
          // Limpiar pantalla y avanzar nivel
          setDroppedItems({})
          setCompletedPairs(0)
          setCurrentLevel(prev => prev + 1)
          dropZonesRef.current = [] // Limpiar referencias
        } else {
          const body = {
            _idActivity,
            approved: true,
            numberOfErrors: errores,
            startedAt,
            endedAt: new Date().toISOString(),
            score: finalScore,
          }
          console.log('Juego completado. Enviando progreso:', body)
          submitProgress(body)
          setGameCompleted(true) // Juego completado
        }
      }, 1500) // Pausa de 1.5seg
    }
    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId)
      }
    }
  }, [completedPairs, currentLevel, errores])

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
    setErrores(0)
    setDroppedItems({})
    setScore(0)
    setCurrentLevel(1)
    setCompletedPairs(0)
    setGameCompleted(false)
    setEarnedStamps({
      amarilla: 0,
      azul: 0,
      morada: 0,
    })
    dropZonesRef.current = [] // Limpiar referencias
    setResetKey(prev => prev + 1) // Forzar re-render
  }

  const currentImages = getCurrentLevelImages() // Obtener imágenes del nivel actual
  const stampCounts = getStampCounts() // Obtener conteo de estampillas

  return {
    // Estados
    droppedItems,
    score,
    completedPairs,
    gameCompleted,
    currentImages,
    stampCounts,
    errores,
    resetkey,
    earnedStamps,
    // Referencias
    dropZonesRef,
    // Funciones
    handleDrop,
    handleFailedDrop,
    onDropZoneLayout,
    resetGame,
    getStampCounts,
    calculateScore,
    getCurrentLevelImages,
  }
}
