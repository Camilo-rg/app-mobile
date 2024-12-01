import { NavigationContainer } from '@react-navigation/native'
import 'react-native-gesture-handler'
import { Provider } from 'react-redux'

import store from './src/store/Store'
import { StackNavigator } from './src/views/StackNavigator'

import { useFonts } from 'expo-font'
import { Akaju, Ocean } from './src/utils/constants/font.constants'
export default function App() {
    const [loaded] = useFonts({ Akaju, Ocean })

    if (!loaded) return null

    return (
        <Provider store={store}>
            <NavigationContainer>
                <StackNavigator />
            </NavigationContainer>
        </Provider>
    )
}
