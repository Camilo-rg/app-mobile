import { createStackNavigator } from '@react-navigation/stack'

import { privateRoutes, publicRoutes } from '../routes/routes'

import useAuth from '../hooks/useAuth'
import { AUTH } from '../utils/constants/redux.constants'

export const StackNavigator = () => {
    const Stack = createStackNavigator()
    const { authentication } = useAuth({ reducer: AUTH })

    return (
        <Stack.Navigator>
            {authentication
                ? privateRoutes?.map(({ component, name, title }, id) => (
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
                ))
                : publicRoutes?.map(({ component, name, title }, id) => (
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
    )
}
