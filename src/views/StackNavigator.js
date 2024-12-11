import { createStackNavigator } from '@react-navigation/stack'

import { privateRoutes, publicRoutes } from '../routes/routes'
import ScreenWrapper from '../components/Wrappers/ScreenWrapper'

import useAuth from '../hooks/useAuth'
import { AUTH } from '../utils/constants/redux.constants'

const Stack = createStackNavigator()
export const StackNavigator = () => {
    const { authentication } = useAuth({ reducer: AUTH })

    return (
        <Stack.Navigator>
            {!authentication
                ? privateRoutes?.map((route, id) => (
                      <Stack.Screen
                          key={id}
                          name={route.name}
                          options={{
                              title: route.title,
                              headerTintColor: 'white',
                              headerTitleAlign: 'center',
                              headerStyle: { backgroundColor: '#525FE1' },
                          }}
                      >
                          {props => (
                              <ScreenWrapper
                                  orientation={route.orientation}
                                  Component={route.component}
                                  {...props}
                              />
                          )}
                      </Stack.Screen>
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
