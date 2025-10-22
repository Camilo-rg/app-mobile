import React, { useState, useContext, createContext, useEffect, useRef } from 'react'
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
    registerDropZone({ id, droppableId, layout })

    return () => {
      removeDropZone(id)
    }
  }, [layout])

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

  // gesture handler
  const onGestureEvent = Animated.event(
    [{ nativeEvent: { translationX: translateX, translationY: translateY } }],
    { useNativeDriver: true }
  )

  // cambio de estado
  const onHandlerStateChange = ({ nativeEvent }) => {
    const { state, translationX, translationY, absoluteX, absoluteY } = nativeEvent

    if (state === State.BEGAN) {
      if (isDraggingRef.current) return
      isDraggingRef.current = true

      translateX.stopAnimation()
      translateY.stopAnimation()

      viewRef.current.measure((x, y, width, height, px, py) => {
        const centerX = px + width / 2
        const centerY = py + height / 2
        const dx = absoluteX - centerX
        const dy = absoluteY - centerY

        // Eliminar la animación y establecer los offsets directamente
        translateX.setOffset(dx)
        translateY.setOffset(dy)
        translateX.setValue(0)
        translateY.setValue(0)
        startDrag(item)
      })
    } else if (
      state === State.END ||
      state === State.CANCELLED ||
      state === State.FAILED
    ) {
      endDrag()

      dropZones.forEach(zone => {
        if (
          absoluteX >= zone.layout.x &&
          absoluteX <= zone.layout.x + zone.layout.width &&
          absoluteY >= zone.layout.y &&
          absoluteY <= zone.layout.y + zone.layout.height
        ) {
          if (zone.droppableId?.includes(targetId)) {
            onDrop?.(item, zone.droppableId, zone.id)
          } else {
            onDropFail?.(item, zone.layout.droppableId, zone.id)
          }
        }
      })
      //Confirmar categorias (color titulo) ambpliar recuardo layout, y vision en niños
      translateX.flattenOffset()
      translateY.flattenOffset()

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
      ]).start(animationFinished => {
        if (animationFinished.finished) isDraggingRef.current = false
      })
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
