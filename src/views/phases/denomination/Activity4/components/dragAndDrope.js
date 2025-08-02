import React, { useState, useContext, createContext, useEffect, useRef } from 'react'
import { View, Animated } from 'react-native'
import {
    GestureHandlerRootView,
    PanGestureHandler,
} from 'react-native-gesture-handler'

const DragDropContext = createContext(null)

//region CONTEXT PROVIDER
export const DragDropContextProvider = ({ children, style }) => {
    const [draggedItem, setDraggedItem] = useState(null)
    const [dropZones, setDropZones] = useState([])
    const containerRef = useRef(null)

    const startDrag = item => setDraggedItem(item)
    const endDrag = () => setDraggedItem(null)

    const registerDropZone = zone => {
        setDropZones(prev => {
            const zoneIndex = prev.findIndex(z => z.id === zone.id)

            if (zoneIndex !== -1) {
                return prev.map(z => {
                    if (z.id === zone.id) {
                        return { ...z, ...zone }
                    }
                    return z
                })
            } else {
                return [...prev, zone]
            }
        })
    }

    return (
        <View ref={containerRef} style={style}>
            <GestureHandlerRootView style={{ flex: 1 }}>
                <DragDropContext.Provider
                    value={{
                        draggedItem,
                        startDrag,
                        endDrag,
                        registerDropZone,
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

//region DROPPABLE
export const Droppable = ({ id, droppableId, children, style }) => {
    const { registerDropZone } = useContext(DragDropContext)
    const viewRef = useRef(null)
    const [layout, setLayout] = useState({ x: 0, y: 0, width: 0, height: 0 })

    const updateLayout = () => {
        viewRef.current?.measure((x, y, width, height, pageX, pageY) => {
            setLayout({ x: pageX, y: pageY, width, height })
        })
    }

    useEffect(() => {
        registerDropZone({
            id,
            droppableId,
            layout,
        })
    }, [layout])

    return (
        <View ref={viewRef} onLayout={updateLayout} style={style}>
            {children}
        </View>
    )
}

//region DRAGGABLE
export const Draggable = ({ item, children, onDrop, style }) => {
    const { startDrag, endDrag, dropZones } = useContext(DragDropContext)
    const translateX = useRef(new Animated.Value(0)).current
    const translateY = useRef(new Animated.Value(0)).current
    const viewRef = useRef(null)
    const initialPosition = useRef({ x: 0, y: 0, width: 0, height: 0 })
    const lastTranslation = useRef({ x: 0, y: 0 })

    const onGestureEvent = Animated.event(
        [
            {
                nativeEvent: {
                    translationX: translateX,
                    translationY: translateY,
                },
            },
        ],
        { useNativeDriver: true }
    )

    const onHandlerStateChange = ({ nativeEvent }) => {
        const { state, translationX, translationY } = nativeEvent

        if (state === 2) {
            // INICIO DEL ARRASTRE
            viewRef.current.measure((x, y, width, height, px, py) => {
                initialPosition.current = { x: px, y: py, width, height }
            })
            startDrag(item)
        } else if (state === 5) {
            // FIN DEL ARRASTRE
            endDrag()

            const finalX = initialPosition.current.x + translationX
            const finalY = initialPosition.current.y + translationY
            const centerX = finalX + initialPosition.current.width / 2
            const centerY = finalY + initialPosition.current.height / 2

            // Verificar todas las zonas de drop
            dropZones.forEach(zone => {
                if (
                    centerX >= zone.layout.x &&
                    centerX <= zone.layout.x + zone.layout.width &&
                    centerY >= zone.layout.y &&
                    centerY <= zone.layout.y + zone.layout.height
                ) {
                    onDrop?.(item, zone.droppableId, zone.id)
                }
            })

            Animated.timing(translateX, {
                toValue: 0,
                duration: 200,
                useNativeDriver: true,
            }).start()

            Animated.timing(translateY, {
                toValue: 0,
                duration: 200,
                useNativeDriver: true,
            }).start()

            lastTranslation.current = { x: translationX, y: translationY }
        }
    }

    return (
        <PanGestureHandler
            onGestureEvent={onGestureEvent}
            onHandlerStateChange={onHandlerStateChange}
            minPointers={1}
            maxPointers={1}
        >
            <Animated.View
                ref={viewRef}
                style={[
                    style,
                    {
                        transform: [
                            { translateX: translateX },
                            { translateY: translateY },
                        ],
                    },
                ]}
            >
                {children}
            </Animated.View>
        </PanGestureHandler>
    )
}
