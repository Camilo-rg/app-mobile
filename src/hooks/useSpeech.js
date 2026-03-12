import { useEffect } from 'react'
import * as Speech from 'expo-speech'

const DEFAULT_OPTIONS = {
  language: 'es-ES',
  pitch: 1.0,
  rate: 1.2,
}

export const useSpeech = (message, options = {}) => {
  const speak = text => {
    Speech.stop()
    Speech.speak(text, { ...DEFAULT_OPTIONS, ...options })
  }

  useEffect(() => {
    if (message) speak(message)
    return () => Speech.stop()
  }, [])

  return { speak }
}
