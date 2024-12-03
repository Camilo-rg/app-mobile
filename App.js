import { NavigationContainer } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import 'react-native-gesture-handler'
import { Provider } from 'react-redux'

import { FontProvider } from './src/context/FontContext/FontContext'
import store from './src/store/Store'
import { options } from './routes'

export default function App() {
    const Stack = createStackNavigator()

    return (
        <Provider store={store}>
            <FontProvider>
                <NavigationContainer>
                    <Stack.Navigator>
                        {options.map(({ component, name, title }, id) => (
                            <Stack.Screen
                                key={id}
                                name={name}
                                component={component}
                                options={{
                                    title,
                                    headerTintColor: 'white',
                                    headerTitleAlign: 'center',
                                    headerStyle: { backgroundColor: '#525FE1' },
                                }}
                            />
                        ))}
                    </Stack.Navigator>
                </NavigationContainer>
            </FontProvider>
        </Provider>
    )
}
