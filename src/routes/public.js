import { createStackNavigator } from '@react-navigation/stack'
import { publicRoutes } from './routes'

const Stack = createStackNavigator()

export const Public = () => (
  <Stack.Navigator>
    {publicRoutes.map((route, id) => (
      <Stack.Screen
        key={id}
        name={route.name}
        component={route.component}
        options={{
          title: route.title,
          headerTintColor: 'white',
          headerTitleAlign: 'center',
          headerStyle: { backgroundColor: '#525FE1' },
        }}
      />
    ))}
  </Stack.Navigator>
)
