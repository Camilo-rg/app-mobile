import { NavigationContainer } from '@react-navigation/native'
import 'react-native-gesture-handler'
import { Provider } from 'react-redux'

import { FontProvider } from './src/context/FontContext/FontContext'
import store from './src/store/Store'
import { StackNavigator } from './src/views/StackNavigator'

export default function App() {
    return (
        <FontProvider>
            <Provider store={store}>
                <NavigationContainer>
                    <StackNavigator />
                </NavigationContainer>
            </Provider>
        </FontProvider>
    )
}

/*return (
  <AlertNotificationRoot>
  <Index></Index>
  </AlertNotificationRoot>
  
);*/

/*const Tap = createBottomTabNavigator();

return (
  <>
    <StatusBar style='auto' />
    <NavigationContainer>
      <Tap.Navigator>
        <Tap.Screen name="HomeT" component={HomeT} />
        <Tap.Screen name="ScreenOneT" component={ScreenOneT} />
        <Tap.Screen name="ScreenTwoT" component={ScreenTwoT} />
      </Tap.Navigator>
    </NavigationContainer>
  </>
);
*/

/*const Drawer = createDrawerNavigator();

return (
  <>
    <StatusBar style='auto' />
    <NavigationContainer>
      <Drawer.Navigator>
        <Drawer.Screen name="Home" component={HomeD} />
        <Drawer.Screen name="ScreenOneD" component={ScreenOneD} />
        <Drawer.Screen name="ScreenTwoD" component={ScreenTwoD} />
      </Drawer.Navigator>
    </NavigationContainer>
    <Boton text='Donaciones'></Boton>
  </>
);*/

/*const Stack = createNativeStackNavigator();

return (
  <>
    <NavigationContainer>
      <StatusBar style='auto' />
      <Stack.Navigator>
        <Stack.Screen name="Home" component={Home} options={{title:'Inicio'}} />
        <Stack.Screen name="ScreenOne" component={ScreenOne} />
        <Stack.Screen name="ScreenTwo" component={ScreenTwo} />
      </Stack.Navigator>
    </NavigationContainer>
    <Boton text='Donaciones'></Boton>
  </>
);*/
