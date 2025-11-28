import 'react-native-gesture-handler'
import { useFonts } from 'expo-font'
import { Provider } from 'react-redux'
import { StatusBar } from 'expo-status-bar'
import { I18nextProvider } from 'react-i18next'
import * as NavigationBar from 'expo-navigation-bar'
import { NavigationContainer } from '@react-navigation/native'
import { useCallback, useEffect, useState } from 'react'
import * as SplashScreen from 'expo-splash-screen'
import { View } from 'react-native'

import { StackNavigator } from './src/views/StackNavigator'

import i18n from './src/i18n/config'
import store from './src/store/Store'
import { Akaju, Ocean } from './src/utils/constants/font.constants'
import { AlertNotificationRoot } from 'react-native-alert-notification'

SplashScreen.preventAutoHideAsync()

export default function App() {
  const [appIsReady, setAppIsReady] = useState(false)
  const [fontsLoaded] = useFonts({ Akaju, Ocean })

  useEffect(() => {
    async function prepare() {
      try {
        NavigationBar.setVisibilityAsync('hidden')
        // Artificially delay for two seconds to simulate a slow loading
        // experience. Please remove this if you copy and paste the code!
        // await new Promise((resolve) => setTimeout(resolve, 2000))
      } catch (e) {
        console.warn(e)
      } finally {
        // Tell the application to render
        setAppIsReady(true)
      }
    }

    if (fontsLoaded) {
      prepare()
    }
  }, [fontsLoaded])

  const onLayoutRootView = useCallback(async () => {
    if (appIsReady) {
      await SplashScreen.hideAsync()
    }
  }, [appIsReady])

  if (!appIsReady) {
    return null
  }

  return (
    <View style={{ flex: 1 }} onLayout={onLayoutRootView}>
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
    </View>
  )
}
