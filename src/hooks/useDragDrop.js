import { useRef, useState } from "react"
export const useDragDrop = () => {
    const [droppedItems, setDroppedItems] = useState({})
    const dropZonesRef = useRef([])


    const handleDrop = (draggedItem, dropPosition) => {
        console.log('Inicio handleDrop')
        console.log('dropPosition:', dropPosition)
        console.log('dropZones en handleDrop:', dropZonesRef.current)
        dropZonesRef.current.forEach(zone => {
            const { x, y, width, height, id, type } = zone
            // Verified position drop is intro zone            
            if (
                dropPosition.x >= x &&
                dropPosition.x <= x + width &&
                dropPosition.y >= y &&
                dropPosition.y <= y + height
            ) {
                console.log(
                    `dropPosition dentro de los límites de la zona con id ${id}`
                )
                // Verifica si los tipos coinciden
                if (draggedItem.type === type) {
                    console.log('entrando a validacion type')

                    setDroppedItems(prev => ({
                        ...prev,
                        [id]: draggedItem,
                    }))
                } else {
                    console.log(
                        `Tipos no coinciden: draggedItem.type (${draggedItem.type}) !== zone.type (${type})`
                    )
                }
            } else {
                console.log(
                    `dropPosition fuera de los límites de la zona con id ${id}`
                )
            }
        })
    }

    const onDropZoneLayout = (event, img) => {
        const node = event.target

        node.measure((fx, fy, width, height, px, py) => {
            console.log('Medida Absoluta de Zona:', { px, py, width, height })

            dropZonesRef.current = [
                ...dropZonesRef.current.filter(dz => dz.id !== img.id),
                { id: img.id, type: img.type, x: px, y: py, width, height },
            ]
        })
    }

    return { handleDrop, onDropZoneLayout, dropZonesRef, droppedItems }

}