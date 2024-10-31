import { I18nextProvider } from 'react-i18next'

import { NavigationContainer } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import 'react-native-gesture-handler'
import { Provider } from 'react-redux'
import store from './src/store/Store'

import { options } from './src/routes'
import { SelectLanguage } from './src/component/SelectLanguage/SelectLanguage'
import i18n from './src/i18n/config'

export default function App() {
    const Stack = createStackNavigator()

    return (
        <Provider store={store}>
            <I18nextProvider i18n={i18n}>
                <NavigationContainer>
                    <SelectLanguage />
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
            </I18nextProvider>
        </Provider>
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
