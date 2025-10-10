import { useState, useContext, createContext, useEffect, useRef } from 'react'
import { View, Animated, Dimensions } from 'react-native'
import {
  GestureHandlerRootView,
  PanGestureHandler,
  State,
} from 'react-native-gesture-handler'

const DragDropContext = createContext(null)

export const DragDropContextProvider = ({ children, style }) => {
  const [draggedItem, setDraggedItem] = useState(null)
  const [dropZones, setDropZones] = useState([])
  const containerRef = useRef(null)

  const startDrag = item => setDraggedItem(item)
  const endDrag = () => setDraggedItem(null)

  const registerDropZone = zone => {
    setDropZones(prev => {
      const updatedZones = prev.filter(z => z.id !== zone.id)
      return [...updatedZones, zone]
    })
  }

  const removeDropZone = id => {
    setDropZones(prev => prev.filter(z => z.id !== id))
  }

  useEffect(() => {
    const updateAllDropZones = () => {
      setDropZones(prev => prev.map(z => ({ ...z, layout: z.layout })))
    }

    const subscription = Dimensions.addEventListener('change', updateAllDropZones)
    return () => subscription.remove()
  }, [])

  return (
    <View ref={containerRef} style={style}>
      <GestureHandlerRootView style={{ flex: 1, flexDirection: 'row' }}>
        <DragDropContext.Provider
          value={{
            draggedItem,
            startDrag,
            endDrag,
            registerDropZone,
            removeDropZone,
            dropZones,
            containerRef,
          }}
        >
          {children}
        </DragDropContext.Provider>
      </GestureHandlerRootView>
    </View>
  )
}

export const Droppable = ({ id, droppableId = [], children, style }) => {
  const { registerDropZone, removeDropZone } = useContext(DragDropContext)
  const viewRef = useRef(null)
  const [layout, setLayout] = useState({ x: 0, y: 0, width: 0, height: 0 })

  const updateLayout = () => {
    viewRef.current?.measure((x, y, width, height, pageX, pageY) => {
      setLayout({ x: pageX, y: pageY, width, height })
    })
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      registerDropZone({ id, droppableId, layout })
    }, 100)

    return () => {
      clearTimeout(timer)
      removeDropZone(id)
    }
  }, [layout, id, droppableId])

  return (
    <View ref={viewRef} onLayout={updateLayout} style={style}>
      {children}
    </View>
  )
}

export const Draggable = ({
  item,
  targetId,
  onDrop,
  onDropFail,
  children,
  style,
}) => {
  const { startDrag, endDrag, dropZones } = useContext(DragDropContext)
  const translateX = useRef(new Animated.Value(0)).current
  const translateY = useRef(new Animated.Value(0)).current
  const viewRef = useRef(null)
  const isDraggingRef = useRef(false)
  const itemPositionRef = useRef({ x: 0, y: 0 })

  const MOVE_THRESHOLD = 5

  useEffect(() => {
    translateX.setValue(0)
    translateY.setValue(0)
    translateX.setOffset(0)
    translateY.setOffset(0)
    const warmUpAnimation = Animated.timing(translateX, {
      toValue: 0,
      duration: 0,
      useNativeDriver: true,
    })
    warmUpAnimation.start()
  }, [])

  const onGestureEvent = Animated.event(
    [{ nativeEvent: { translationX: translateX, translationY: translateY } }],
    { useNativeDriver: true }
  )

  const onHandlerStateChange = ({ nativeEvent }) => {
    const { state, translationX, translationY } = nativeEvent

    if (state === State.BEGAN) {
      if (isDraggingRef.current) return

      isDraggingRef.current = true

      translateX.stopAnimation()
      translateY.stopAnimation()

      viewRef.current?.measure((fx, fy, width, height, px, py) => {
        itemPositionRef.current = { x: px, y: py, width, height }
      })

      translateX.setValue(0)
      translateY.setValue(0)
      startDrag(item)
    } else if (
      state === State.END ||
      state === State.CANCELLED ||
      state === State.FAILED
    ) {
      endDrag()

      const finalX =
        itemPositionRef.current.x + translationX + itemPositionRef.current.width / 2
      const finalY =
        itemPositionRef.current.y + translationY + itemPositionRef.current.height / 2

      // no importa si se movió o no, solo importa si está dentro de una zona
      const findValidZone = () => {
        return dropZones.find(zone => {
          if (!zone?.layout || zone.layout.width === 0 || zone.layout.height === 0) {
            return false
          }
          return (
            finalX >= zone.layout.x &&
            finalX <= zone.layout.x + zone.layout.width &&
            finalY >= zone.layout.y &&
            finalY <= zone.layout.y + zone.layout.height
          )
        })
      }

      const zoneFound = findValidZone()
      processDropResult(zoneFound)

      function processDropResult(zone) {
        if (zone) {
          const match =
            (Array.isArray(zone.droppableId) &&
              zone.droppableId.includes(targetId)) ||
            zone.droppableId === targetId

          if (match) {
            // ✅ CAMBIO: Match exitoso - resetear y ejecutar callback inmediatamente
            translateX.setValue(0)
            translateY.setValue(0)
            isDraggingRef.current = false

            // Ejecutar callback sin delay
            onDrop?.(item, zone.droppableId, zone.id, finalX, finalY)
          } else {
            // Match fallido: ejecutar callback y animar retorno
            onDropFail?.(item, finalX, finalY)

            Animated.parallel([
              Animated.timing(translateX, {
                toValue: 0,
                duration: 200,
                useNativeDriver: true,
              }),
              Animated.timing(translateY, {
                toValue: 0,
                duration: 200,
                useNativeDriver: true,
              }),
            ]).start(() => {
              isDraggingRef.current = false
            })
          }
        } else {
          // No está en ninguna zona: solo retornar sin contar error
          Animated.parallel([
            Animated.timing(translateX, {
              toValue: 0,
              duration: 200,
              useNativeDriver: true,
            }),
            Animated.timing(translateY, {
              toValue: 0,
              duration: 200,
              useNativeDriver: true,
            }),
          ]).start(() => {
            isDraggingRef.current = false
          })
        }
      }
    }
  }

  return (
    <PanGestureHandler
      onGestureEvent={onGestureEvent}
      onHandlerStateChange={onHandlerStateChange}
    >
      <Animated.View
        ref={viewRef}
        style={[style, { transform: [{ translateX }, { translateY }] }]}
      >
        {children}
      </Animated.View>
    </PanGestureHandler>
  )
}
