import { StatusBar } from 'expo-status-bar'
import { NavigationContainer } from '@react-navigation/native'
import { AlertNotificationRoot } from 'react-native-alert-notification'
import { createStackNavigator } from '@react-navigation/stack'
import 'react-native-gesture-handler'
import Login from './screens/Login/Login'
import Registro from './screens/Login/Registro'
import RegistroJugador from './screens/Login/RegistroJugador'
import Act1A from './screens/Fases/Asociacion/Actividad1A'
import Act2A from './screens/Fases/Asociacion/Actividad2A'
import Act3 from './screens/Fases/Asociacion/Actividad3'
import Act4 from './screens/Fases/Asociacion/Actividad4'
import Act5 from './screens/Fases/Asociacion//Actividad5'
import Act6 from './screens/Fases/Asociacion/Actividad6'
import Act7 from './screens/Fases/Asociacion/Actividad7'
import Act8 from './screens/Fases/Asociacion/Actividad8'
import Act9 from './screens/Fases/Asociacion/Actividad9'
import Act1S from './screens/Fases/Seleccion/Actividad1S'
import CapibaraScreen from './screens/Fases/capi'
import Fases from './screens/Fases/Fases'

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
                        name='Fases'
                        component={Fases}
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
                        name='Actividad2A'
                        component={Act2A}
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
                        name='Actividad4'
                        component={Act4}
                        options={{
                            title: ' ',
                            headerTintColor: 'white',
                            headerTitleAlign: 'center',
                            headerStyle: { backgroundColor: '#525FE1' },
                        }}
                    />
                    <Stack.Screen
                        name='Actividad5'
                        component={Act5}
                        options={{
                            title: ' ',
                            headerTintColor: 'white',
                            headerTitleAlign: 'center',
                            headerStyle: { backgroundColor: '#525FE1' },
                        }}
                    />
                    <Stack.Screen
                        name='Actividad6'
                        component={Act6}
                        options={{
                            title: ' ',
                            headerTintColor: 'white',
                            headerTitleAlign: 'center',
                            headerStyle: { backgroundColor: '#525FE1' },
                        }}
                    />
                    <Stack.Screen
                        name='Actividad7'
                        component={Act7}
                        options={{
                            title: ' ',
                            headerTintColor: 'white',
                            headerTitleAlign: 'center',
                            headerStyle: { backgroundColor: '#525FE1' },
                        }}
                    />
                    <Stack.Screen
                        name='Actividad8'
                        component={Act8}
                        options={{
                            title: ' ',
                            headerTintColor: 'white',
                            headerTitleAlign: 'center',
                            headerStyle: { backgroundColor: '#525FE1' },
                        }}
                    />
                    <Stack.Screen
                        name='Actividad9'
                        component={Act9}
                        options={{
                            title: ' ',
                            headerTintColor: 'white',
                            headerTitleAlign: 'center',
                            headerStyle: { backgroundColor: '#525FE1' },
                        }}
                    />
                    <Stack.Screen
                        name='Actividad1S'
                        component={Act1S}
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
