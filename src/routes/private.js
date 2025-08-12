import { createStackNavigator } from '@react-navigation/stack'

import { privateRoutes } from './routes'
import ScreenWrapper from '../components/Wrappers/ScreenWrapper'
import PrivateWrapper from '../components/Wrappers/PrivateWrapper'
import { PlayerWrapper } from '../components/Wrappers/PlayerWrapper'

const Stack = createStackNavigator()

export const Private = () => (
  <PlayerWrapper>
    <PrivateWrapper>
      <Stack.Navigator>
        {privateRoutes.map((route, id) => (
          <Stack.Screen
            key={id}
            name={route.name}
            options={{
              headerShown: false,
              title: route.title,
              headerTintColor: 'white',
              headerTitleAlign: 'center',
              headerStyle: { backgroundColor: '#525FE1' },
            }}
          >
            {({ navigation }) => (
              <ScreenWrapper
                orientation={route.orientation}
                Component={route.component}
                navigation={navigation}
              />
            )}
          </Stack.Screen>
        ))}
      </Stack.Navigator>
    </PrivateWrapper>
  </PlayerWrapper>
)
