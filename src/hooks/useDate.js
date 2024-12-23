import { useState, useCallback } from 'react'

/**
 * Hook para manejar la selección de fechas con DateTimePicker.
 *
 * @param {Date} initialDate - Fecha inicial (por defecto la fecha actual).
 * @returns {Object} - Métodos y estados para manejar la selección de fechas.
 */
export const useDate = (initialDate = new Date()) => {
    const [date, setDate] = useState(initialDate)
    const [showPicker, setShowPicker] = useState(false)

    /**
     * Maneja el cambio de fecha desde el selector.
     * @param {Event} event - Evento del DateTimePicker.
     * @param {Date | undefined} selectedDate - Fecha seleccionada.
     */
    const handleDateChange = useCallback((event, selectedDate) => {
        setShowPicker(false) // Oculta el selector
        if (selectedDate) {
            setDate(selectedDate) // Actualiza la fecha seleccionada
        }
    }, [])

    /**
     * Abre el selector de fechas.
     */
    const openPicker = useCallback(() => setShowPicker(true), [])

    /**
     * Cierra el selector de fechas.
     */
    const closePicker = useCallback(() => setShowPicker(false), [])

    return {
        date,
        setDate,
        showPicker,
        openPicker,
        closePicker,
        handleDateChange,
    }
}
