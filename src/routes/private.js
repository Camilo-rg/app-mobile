import { createStackNavigator } from '@react-navigation/stack'

import { privateRoutes } from './routes'
import ScreenWrapper from '../components/Wrappers/ScreenWrapper'
import PrivateWrapper from '../components/Wrappers/PrivateWrapper'

const Stack = createStackNavigator()

export const Private = () => (
  <PrivateWrapper>
    <Stack.Navigator>
      {privateRoutes.map((route, id) => (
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
      ))}
    </Stack.Navigator>
  </PrivateWrapper>
)
