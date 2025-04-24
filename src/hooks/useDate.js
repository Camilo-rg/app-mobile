import { useState, useCallback } from 'react'

export const useDate = (initialDate = new Date(), { handleChange }) => {
    const [date, setDate] = useState(initialDate)
    const [showPicker, setShowPicker] = useState(false)

    const handleDateChange = useCallback((event, selectedDate) => {
        setShowPicker(false)
        if (selectedDate) {
            setDate(selectedDate)
            const formattedDate = selectedDate.toLocaleDateString('en-GB')

            handleChange(formattedDate)
        }
    }, [])

    const openPicker = useCallback(() => setShowPicker(true), [])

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
