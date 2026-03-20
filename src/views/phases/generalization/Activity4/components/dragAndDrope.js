import {
  useState,
  useContext,
  createContext,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from 'react'
import { View, Animated, Dimensions } from 'react-native'
import {
  GestureHandlerRootView,
  PanGestureHandler,
} from 'react-native-gesture-handler'

const DragDropContext = createContext(null)

export const DragDropContextProvider = ({ children, style }) => {
  const [draggedItem, setDraggedItem] = useState(null)
  const [dropZones, setDropZones] = useState([])
  const containerRef = useRef(null)

  const startDrag = useCallback(item => setDraggedItem(item), [])
  const endDrag = useCallback(() => setDraggedItem(null), [])

  const registerDropZone = useCallback(zone => {
    setDropZones(prev => {
      const index = prev.findIndex(z => z.id === zone.id)
      if (index >= 0) {
        if (JSON.stringify(prev[index]) === JSON.stringify(zone)) {
          return prev
        }
        const newZones = [...prev]
        newZones[index] = zone
        return newZones
      }
      return [...prev, zone]
    })
  }, [])

  const removeDropZone = useCallback(id => {
    setDropZones(prev => prev.filter(z => z.id !== id))
  }, [])

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', () => {})
    return () => subscription.remove()
  }, [])

  const contextValue = useMemo(
    () => ({
      draggedItem,
      dropZones,
      startDrag,
      endDrag,
      registerDropZone,
      removeDropZone,
    }),
    [draggedItem, dropZones, startDrag, endDrag, registerDropZone, removeDropZone],
  )

  return (
    //porque se quito el containerref y se mueve todo dentro del context? revisar ia
    <View ref={containerRef} style={style}>
      <GestureHandlerRootView style={{ flex: 1, flexDirection: 'row' }}>
        <DragDropContext.Provider value={contextValue}>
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
  const layoutRef = useRef({ x: 0, y: 0, width: 0, height: 0 })

  const updateLayout = useCallback(() => {
    if (!viewRef.current) return
    viewRef.current?.measure((x, y, width, height, pageX, pageY) => {
      const newLayout = { x: pageX, y: pageY, width, height }
      if (
        layoutRef.current.x === newLayout.x &&
        layoutRef.current.y === newLayout.y &&
        layoutRef.current.width === newLayout.width &&
        layoutRef.current.height === newLayout.height
      )
        return

      layoutRef.current = newLayout
      registerDropZone({ id, droppableId, layout: newLayout })
    })
  }, [id, JSON.stringify(droppableId), registerDropZone])

  useEffect(() => {
    registerDropZone({ id, droppableId, layout: layoutRef.current })
    const t = setTimeout(() => updateLayout(), 50)
    return () => {
      clearTimeout(t)
      removeDropZone(id)
    }
  }, [
    id,
    JSON.stringify(droppableId),
    registerDropZone,
    removeDropZone,
    updateLayout,
  ])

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
  const initialPosition = useRef({ x: 0, y: 0, width: 0, height: 0 })
  const isDraggingRef = useRef(false)

  const onGestureEvent = Animated.event(
    [{ nativeEvent: { translationX: translateX, translationY: translateY } }],
    { useNativeDriver: true },
  )

  const onHandlerStateChange = useCallback(
    ({ nativeEvent }) => {
      const { state, translationX, translationY } = nativeEvent

      if (state === 2) {
        // Estado: BEGAN (comenzó a arrastrar)
        isDraggingRef.current = true
        if (viewRef.current) {
          viewRef.current.measure((x, y, width, height, px, py) => {
            initialPosition.current = { x: px, y: py, width, height }
          })
          startDrag(item)
        }
      } else if (state === 5) {
        isDraggingRef.current = false
        endDrag()

        const { absoluteX, absoluteY } = nativeEvent

        // ✅ Determinar ANTES de animar si el drop es correcto
        let matchedZone = null
        let isCorrectDrop = false

        for (const zone of dropZones) {
          if (
            absoluteX >= zone.layout.x &&
            absoluteX <= zone.layout.x + zone.layout.width &&
            absoluteY >= zone.layout.y &&
            absoluteY <= zone.layout.y + zone.layout.height
          ) {
            matchedZone = zone
            isCorrectDrop = zone.droppableId?.includes(targetId) ?? false
            break
          }
        }

        if (isCorrectDrop) {
          setTimeout(() => {
            onDrop?.(item, matchedZone.droppableId, matchedZone.id)
          }, 0)
        } else {
          Animated.parallel([
            Animated.timing(translateX, {
              toValue: 0,
              duration: 150,
              useNativeDriver: true,
            }),
            Animated.timing(translateY, {
              toValue: 0,
              duration: 150,
              useNativeDriver: true,
            }),
          ]).start(() => {
            if (matchedZone) {
              onDropFail?.(item, matchedZone.droppableId, matchedZone.id)
            }
          })
        }
      }
    },
    [item, targetId, dropZones, onDrop, onDropFail, startDrag, endDrag],
  )

  return (
    <PanGestureHandler
      onGestureEvent={onGestureEvent}
      onHandlerStateChange={onHandlerStateChange}
    >
      <Animated.View
        ref={viewRef}
        collapsable={false}
        style={[style, { transform: [{ translateX }, { translateY }] }]}
      >
        {children}
      </Animated.View>
    </PanGestureHandler>
  )
}
