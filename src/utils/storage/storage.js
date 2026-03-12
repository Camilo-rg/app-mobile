import { JWT_KEY } from '../constants/environment.constants'
import { jwtDecode } from 'jwt-decode'
import AsyncStorage from '@react-native-async-storage/async-storage'

export const SaveItem = async ({ key = JWT_KEY, newItem }) => {
    try {
        await AsyncStorage.setItem(key, newItem)
        return true
    } catch (error) {
        return false
    }
}

export const GetItem = async ({ key = JWT_KEY } = {}) => {
    try {
        const value = await AsyncStorage.getItem(key)
        return value
    } catch (error) {
        return null
    }
}

export const RemoveItem = async ({ key = JWT_KEY }) => {
    try {
        await AsyncStorage.removeItem(key)
        return true
    } catch (error) {
        return false
    }
}

export const IsValidToken = async () => {
    try {
        const token = await AsyncStorage.getItem(JWT_KEY)
        if (![undefined, null, ''].includes(token)) {
            const current = jwtDecode(token || '')
            return current.exp >= Math.round(new Date().getTime() / 1000)
        }
        return false
    } catch (e) {
        return false
    }
}

export const ClearData = async () => {
    try {
        await AsyncStorage.clear()
        return true
    } catch (e) {
        return false
    }
}
