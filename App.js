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
import { AlertNotificationRoot } from 'react-native-alert-notification'

SplashScreen.preventAutoHideAsync()

export default function App() {
  const [appIsReady, setAppIsReady] = useState(false)
  const [fontsLoaded, fontError] = useFonts({
    Akaju: require('./src/assets/fonts/Akaju.otf'),
    Ocean: require('./src/assets/fonts/SuperOcean.ttf'),
  })

  useEffect(() => {
    if (fontError) {
      console.warn('❌ Font error:', fontError)
    }
    if (fontsLoaded) {
      console.warn('✅ Fonts cargados correctamente')
    }
  }, [fontsLoaded, fontError])

  useEffect(() => {
    async function prepare() {
      try {
        NavigationBar.setVisibilityAsync('hidden')
      } catch (e) {
        console.warn(e)
      } finally {
        // Tell the application to render
        setAppIsReady(true)
      }
    }

    if (fontsLoaded || fontError) {
      if (fontError) {
        console.warn('Error cargando fuentes:', fontError)
      }
      prepare()
    }
  }, [fontsLoaded, fontError])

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
