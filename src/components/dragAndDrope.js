import React, { useState, useContext, createContext, useEffect, useRef } from 'react'
import { View, Animated } from 'react-native'
import {
    GestureHandlerRootView,
    PanGestureHandler,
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
            const zoneIndex = prev.findIndex(z => z.id === zone.id)
            if (zoneIndex !== -1) {
                return prev.map(z => (z.id === zone.id ? { ...z, ...zone } : z))
            } else {
                return [...prev, zone]
            }
        })
    }

    return (
        <View ref={containerRef} style={style}>
            <GestureHandlerRootView style={{ flex: 1, flexDirection: 'row' }}>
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
        registerDropZone({ id, droppableId, layout })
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
    const initialPosition = useRef({ x: 0, y: 0, width: 0, height: 0 })

    const onGestureEvent = Animated.event(
        [{ nativeEvent: { translationX: translateX, translationY: translateY } }],
        { useNativeDriver: true }
    )

    const onHandlerStateChange = ({ nativeEvent }) => {
        const { state, translationX, translationY } = nativeEvent

        if (state === 2) {
            viewRef.current.measure((x, y, width, height, px, py) => {
                initialPosition.current = { x: px, y: py, width, height }
            })
            startDrag(item)
        } else if (state === 5) {
            endDrag()
            const finalX = initialPosition.current.x + translationX
            const finalY = initialPosition.current.y + translationY
            const centerX = finalX + initialPosition.current.width / 2
            const centerY = finalY + initialPosition.current.height / 2

            dropZones.forEach(zone => {
                if (
                    centerX >= zone.layout.x &&
                    centerX <= zone.layout.x + zone.layout.width &&
                    centerY >= zone.layout.y &&
                    centerY <= zone.layout.y + zone.layout.height
                ) {
                    if (zone.droppableId === targetId) {
                        onDrop?.(item, zone.droppableId, zone.id)
                    } else {
                        onDropFail?.(item, zone.droppableId, zone.id)
                    }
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
