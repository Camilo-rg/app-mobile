import 'react-native-gesture-handler'
import { useFonts } from 'expo-font'
import { Provider } from 'react-redux'
import { StatusBar } from 'expo-status-bar'
import { I18nextProvider } from 'react-i18next'
import * as NavigationBar from 'expo-navigation-bar'
import { NavigationContainer } from '@react-navigation/native'

import { StackNavigator } from './src/views/StackNavigator'

import i18n from './src/i18n/config'
import store from './src/store/Store'
import { Akaju, Ocean } from './src/utils/constants/font.constants'
import { AlertNotificationRoot } from 'react-native-alert-notification'
import { useEffect } from 'react'

export default function App() {
  const [loaded] = useFonts({ Akaju, Ocean })
  useEffect(() => {
    NavigationBar.setVisibilityAsync('hidden').catch(console.warn)
  }, [])

  if (!loaded) return null

  return (
    <Provider store={store}>
      <I18nextProvider i18n={i18n}>
        <AlertNotificationRoot>
          <NavigationContainer>
            <StackNavigator />
            <StatusBar hidden />
          </NavigationContainer>
        </AlertNotificationRoot>
      </I18nextProvider>
    </Provider>
  )
}
