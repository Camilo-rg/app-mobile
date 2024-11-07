import React, {
  useState,
  useContext,
  createContext,
  useEffect,
  useRef,
} from "react";
import { View, Animated } from "react-native";
import {
  GestureHandlerRootView,
  PanGestureHandler,
} from "react-native-gesture-handler";

const DragDropContext = createContext(null);

// region CONTEXT PROVIDER
export const DragDropContextProvider = ({ children, style }) => {
  const [draggedItem, setDraggedItem] = useState(null);
  const [dropZones, setDropZones] = useState([]);
  const containerRef = useRef(null);

  const startDrag = (item) => setDraggedItem(item);
  const endDrag = () => setDraggedItem(null);

  // Registro de zonas de arrastre
  const registerDropZone = (zone) => {
    setDropZones((prev) => {
      const zoneIndex = prev.findIndex((z) => z.id === zone.id);

      if (zoneIndex !== -1) {
        return prev.map((z) => {
          if (z.id === zone.id) {
            return { ...z, ...zone };
          }
          return z;
        });
      } else {
        return [...prev, zone];
      }
    });
  };

  return (
    <View ref={containerRef} style={style}>
      <GestureHandlerRootView style={[{ flex: 1 }, { flexDirection: "row" }]}>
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
  );
};

// region DROPPABLE
export const Droppable = ({ id, droppableId, children, style }) => {
  const { registerDropZone } = useContext(DragDropContext);
  const viewRef = useRef(null);

  const measureAndRegister = () => {
    if (viewRef.current) {
      viewRef.current.measure((x, y, width, height, pageX, pageY) => {
        registerDropZone({
          id,
          droppableId,
          layout: { x: pageX, y: pageY, width, height },
        });
      });
    }
  };

  useEffect(() => {
    measureAndRegister(); 
  }, [droppableId]); 

  const onLayout = () => {
    measureAndRegister();
  };

  return (
    <View ref={viewRef} onLayout={onLayout} style={style}>
      {children}
    </View>
  );
};

// region DRAGGABLE
export const Draggable = ({ item, children, onDrop, style }) => {
  const { startDrag, dropZones, draggedItem } = useContext(DragDropContext);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const translateX = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;

  const viewRef = useRef(null);
  const initialPosition = useRef({ x: 0, y: 0 });
  const lastOffset = useRef({ x: 0, y: 0 });

  const onGestureEvent = (event) => {
    const { translationX, translationY } = event.nativeEvent;
    translateX.setValue(lastOffset.current.x + translationX);
    translateY.setValue(lastOffset.current.y + translationY);
  };

  const onHandlerStateChange = (event) => {
    const {
      oldState,
      state,
      translationX,
      translationY,
      absoluteX,
      absoluteY,
    } = event.nativeEvent;

    if (state === 1 || state === 3) {
      // FAILED or CANCELLED
      Animated.spring(translateX, {
        toValue: 0,
        useNativeDriver: true,
      }).start();
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
      }).start();
      setOffset({ x: 0, y: 0 });
      lastOffset.current = { x: 0, y: 0 };
    } else if (state === 2) {
      // BEGAN 
      startDrag(item);
      viewRef.current?.measure((fx, fy, width, height, px, py) => {
        const offsetX = Math.abs(px - absoluteX) - width / 2;
        const offsetY = Math.abs(py - absoluteY) - height / 2;

        // Reset position after successful drop with smooth transition
        Animated.spring(translateX, {
          toValue: offsetX,
          useNativeDriver: true,
        }).start();
        Animated.spring(translateY, {
          toValue: offsetY,
          useNativeDriver: true,
        }).start();
        // Limpiar valores de desplazamiento cuando se elimina un objeto
        setOffset({
          x: offsetX,
          y: offsetY,
        });
        lastOffset.current = { x: offsetX, y: offsetY };
      });
    } else if (state === 5) {
      // END - Cuando el gesto termina, verificar si hay un "drop"
      let currentPosition = [];
      viewRef.current?.measure((fx, fy, width, height, px, py) => {
        currentPosition = [px + width / 2, py + height / 2];
      });

      lastOffset.current = {
        x: lastOffset.current.x + translationX,
        y: lastOffset.current.y + translationY,
      };

      setTimeout(() => {
        // Check for collisions with drop zones
        dropZones.forEach(({ id, droppableId, layout }) => {
          if (
            currentPosition[0] >= layout.x &&
            currentPosition[0] <= layout.x + layout.width &&
            currentPosition[1] >= layout.y &&
            currentPosition[1] <= layout.y + layout.height
          ) {
            onDrop?.(item, droppableId, id);
          }
        });
        // Reset position after successful drop with smooth transition
        Animated.spring(translateX, {
          toValue: 0,
          useNativeDriver: true,
        }).start();
        Animated.spring(translateY, {
          toValue: 0,
          useNativeDriver: true,
        }).start();
        // Limpiar valores de desplazamiento cuando se elimina un objeto
        setOffset({ x: 0, y: 0 });
        lastOffset.current = { x: 0, y: 0 };
      }, 100);
    }
  };

  useEffect(() => {
    // Limpiar las animaciones cuando el objeto se elimina
    if (!draggedItem || draggedItem !== item) {
      translateX.setValue(0);
      translateY.setValue(0);
    }
  }, [draggedItem, item]); 

  return (
    <PanGestureHandler
      onGestureEvent={onGestureEvent}
      onHandlerStateChange={onHandlerStateChange}
    >
      <Animated.View
        ref={viewRef}
        style={[
          style,
          {
            transform: [{ translateX: translateX }, { translateY: translateY }],
          },
        ]}
      >
        {children}
      </Animated.View>
    </PanGestureHandler>
  );
};
