import { useRef } from 'react'
import { PanResponder } from 'react-native'
import Animated from 'react-native-reanimated'

export const DragAndDropImage = ({ img, dropZone, type, onCorrectDrop }) => {
    const position = useRef(new Animated.ValueXY()).current
    const [isDroppedCorrectly, setIsDroppedCorrectly] = useState(false)

    const handleDrop = (position, type) => {
        if (!dropZone) return

        // Obtener coordenadas finales de la imagen arrastrada
        const draggedX = position.x._value
        const draggedY = position.y._value

        // Verificar si cae en el área de la zona de destino y si es el tipo correcto
        const isInCorrectZone =
            draggedX > dropZone.x &&
            draggedX < dropZone.x + dropZone.width &&
            draggedY > dropZone.y &&
            draggedY < dropZone.y + dropZone.height

        if (isInCorrectZone && type === img.type) {
            console.log(`Imagen correctamente soltada en la zona de ${type}`)
            setIsDroppedCorrectly(true)
            onCorrectDrop(type)
            // Acción cuando es correcto (se queda en el cuadro)
            position.setOffset({
                x: dropZone.x - draggedX,
                y: dropZone.y - draggedY,
            })
            position.setValue({ x: 0, y: 0 })
        } else {
            console.log(`Imagen de tipo incorrecto en zona de ${type}`)
            // Acción cuando es incorrecto (reestablecer la posición)
            /* position.setValue({ x: 0, y: 0 }) */
        }
    }

    //La magia

    const panResponder = PanResponder.create({
        onStartShouldSetPanResponder: () => !isDroppedCorrectly,
        onPanResponderGrant: () => {
            if (!isDroppedCorrectly) {
                position.setOffset({
                    x: position.x._value,
                    y: position.y._value,
                })
                position.setValue({ x: 0, y: 0 })
            }
        },
        onPanResponderMove: Animated.event(
            [null, { dx: position.x, dy: position.y }],
            { useNativeDriver: false }
        ),
        onPanResponderRelease: () => {
            position.flattenOffset()
            handleDrop(position, type)
            if (!isDroppedCorrectly) {
                position.setValue({ x: 0, y: 0 })
            }
        },
    })

    return (
        <Animated.View
            key={img.id}
            style={[
                styles.imageContainer,
                {
                    transform: position.getTranslateTransform(),
                    /* opacity: isDroppedCorrectly ? 1 : 0.6, */
                },
            ]}
            {...panResponder.panHandlers}
        >
            <Image source={img} style={styles.image} />
        </Animated.View>
    )
}
