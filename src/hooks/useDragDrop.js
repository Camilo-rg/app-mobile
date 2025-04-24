import { useRef, useState } from 'react'
export const useDragDrop = () => {
    const [droppedItems, setDroppedItems] = useState({})
    const dropZonesRef = useRef([])

    const handleDrop = (draggedItem, dropPosition) => {
        dropZonesRef.current.forEach(({ x, y, width, height, id, type }) => {
            // Verified position drop is intro zone
            if (
                dropPosition.x >= x &&
                dropPosition.x <= x + width &&
                dropPosition.y >= y &&
                dropPosition.y <= y + height &&
                draggedItem.type === type
            ) {
                // Verifica si los tipos coinciden
                setDroppedItems(prev => ({
                    ...prev,
                    [id]: draggedItem,
                }))
            }
        })
    }

    const onDropZoneLayout = (event, img) => {
        const node = event.target

        node.measure((_fx, _fy, width, height, px, py) => {
            dropZonesRef.current = [
                ...dropZonesRef.current.filter(dz => dz.id !== img.id),
                { id: img.id, type: img.type, x: px, y: py, width, height },
            ]
        })
    }

    return { handleDrop, onDropZoneLayout, dropZonesRef, droppedItems }
}
