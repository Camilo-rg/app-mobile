export const setDropZoneValues = (event, type) => {
    const layout = event.nativeEvent.layout
    console.log(`Drop Zone for ${type}`, layout) // Verificar coordenadas del cuadro de destino
    setDropZones(prev => ({
        ...prev,
        [type]: {
            x: layout.x,
            y: layout.y,
            width: layout.width,
            height: layout.height,
        },
    }))
}
