import { StatusBar } from 'expo-status-bar'
import { NavigationContainer } from '@react-navigation/native'
import { AlertNotificationRoot } from 'react-native-alert-notification'
import { createStackNavigator } from '@react-navigation/stack'
import 'react-native-gesture-handler'
import Login from './screens/Login/Login'
import Registro from './screens/Login/Registro'
import RegistroJugador from './screens/Login/RegistroJugador'
import Act1A from './screens/Games/Actividad1A'
import Act2 from './screens/Games/Actividad2'
import Act3 from './screens/Games/Actividad3'
import CapibaraScreen from './screens/Games/capi'

export default function App() {
    const Stack = createStackNavigator()

    return (
        <>
            <NavigationContainer>
                <Stack.Navigator>
                    <Stack.Screen
                        name='Login'
                        component={Login}
                        options={{
                            title: 'LOGIN',
                            headerTintColor: 'white',
                            headerTitleAlign: 'center',
                            headerStyle: { backgroundColor: '#525FE1' },
                        }}
                    />
                    <Stack.Screen
                        name='capi'
                        component={CapibaraScreen}
                        options={{
                            title: ' ',
                            headerTintColor: 'white',
                            headerTitleAlign: 'center',
                            headerStyle: { backgroundColor: '#525FE1' },
                        }}
                    />
                    <Stack.Screen
                        name='Actividad1A'
                        component={Act1A}
                        options={{
                            title: ' ',
                            headerTintColor: 'white',
                            headerTitleAlign: 'center',
                            headerStyle: { backgroundColor: '#525FE1' },
                        }}
                    />
                    <Stack.Screen
                        name='Actividad2'
                        component={Act2}
                        options={{
                            title: ' ',
                            headerTintColor: 'white',
                            headerTitleAlign: 'center',
                            headerStyle: { backgroundColor: '#525FE1' },
                        }}
                    />
                    <Stack.Screen
                        name='Actividad3'
                        component={Act3}
                        options={{
                            title: ' ',
                            headerTintColor: 'white',
                            headerTitleAlign: 'center',
                            headerStyle: { backgroundColor: '#525FE1' },
                        }}
                    />

                    <Stack.Screen
                        name='RegistroJugador'
                        component={RegistroJugador}
                        options={{
                            title: 'JUGADOR',
                            headerTintColor: 'white',
                            headerTitleAlign: 'center',
                            headerStyle: { backgroundColor: '#525FE1' },
                        }}
                    />
                    <Stack.Screen
                        name='Registro'
                        component={Registro}
                        options={{
                            title: 'Registrar',
                            headerTintColor: 'white',
                            headerTitleAlign: 'center',
                            headerStyle: { backgroundColor: '#525FE1' },
                        }}
                    />
                </Stack.Navigator>
            </NavigationContainer>
        </>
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
