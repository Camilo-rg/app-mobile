import { createContext, useState, useEffect } from 'react'
import * as Font from 'expo-font'

export const FontContext = createContext()

export const FontProvider = ({ children }) => {
    const [fontsLoaded, setFontsLoaded] = useState(false)

    useEffect(() => {
        async function loadFonts() {
            await Font.loadAsync({
                Akaju: require('../../../assets/fonts/Akaju.otf'),
                Ocean: require('../../../assets/fonts/SuperOcean.ttf'),
            })
            setFontsLoaded(true)
        }
        loadFonts()
    }, [])

    return (
        <FontContext.Provider value={{ fontsLoaded }}>
            {fontsLoaded ? children : null}
        </FontContext.Provider>
    )
}
