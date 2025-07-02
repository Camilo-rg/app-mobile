import 'react-native-gesture-handler'
import { Provider } from 'react-redux'
import { I18nextProvider } from 'react-i18next'
import { NavigationContainer } from '@react-navigation/native'

import { StackNavigator } from './src/views/StackNavigator'

import i18n from './src/i18n/config'
import { useFonts } from 'expo-font'
import store from './src/store/Store'
import { Akaju, Ocean } from './src/utils/constants/font.constants'
import { StatusBar } from 'expo-status-bar'
import * as NavigationBar from 'expo-navigation-bar'

export default function App() {
  NavigationBar.setVisibilityAsync('hidden')
  const [loaded] = useFonts({ Akaju, Ocean })

  if (!loaded) return null

  return (
    <Provider store={store}>
      <I18nextProvider i18n={i18n}>
        <NavigationContainer>
          <StackNavigator />
          <StatusBar hidden />
        </NavigationContainer>
      </I18nextProvider>
    </Provider>
  )
}
