import React, { useRef, useState } from 'react';
import { Image, PanResponder, StyleSheet, Animated } from 'react-native';
import { styles } from './Styles';


export const DragDropImg = ({ imageUrl, onDropEnd }) => {
    const position = useRef(new Animated.ValueXY()).current;
    const [dragging, setDragging] = useState(false);

    const panResponder = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onMoveShouldSetPanResponder: () => true,
            onPanResponderGrant: () => {
                position.setOffset({
                    x: position.x._value,
                    y: position.y._value,
                });
                position.setValue({ x: 0, y: 0 });
                setDragging(true);
            },
            onPanResponderMove: Animated.event(
                [
                    null,
                    {
                        dx: position.x,
                        dy: position.y,
                    },
                ],
                { useNativeDriver: false }
            ),
            onPanResponderRelease: (event, gestureState) => {
                position.flattenOffset();
                setDragging(false);
                // Llama a onDropEnd si se proporciona
                if (onDropEnd) {
                    onDropEnd(gestureState);
                }
            },
        })
    ).current;

    return (
        <Animated.View
            style={[
                styles.imageContainer,
                {
                    transform: position.getTranslateTransform(),
                    opacity: dragging ? 0.6 : 1,
                },
            ]}
            {...panResponder.panHandlers}
        >
            <Image style={styles.image} source={imageUrl} />
        </Animated.View>
    );
};

export default DragDropImg;
