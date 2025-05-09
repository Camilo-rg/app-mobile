import { JWT_KEY } from '../constants/environment.constants'
import { jwtDecode } from 'jwt-decode'
import AsyncStorage, {
    useAsyncStorage,
} from '@react-native-async-storage/async-storage'

export const SaveItem = async ({ key = JWT_KEY, newItem }) => {
    const { setItem } = useAsyncStorage(key)
    try {
        await setItem(newItem)
        return true
    } catch (error) {
        return false
    }
}

export const GetItem = async ({ key = JWT_KEY }) => {
    const { getItem } = useAsyncStorage(key)
    console.log('=> => => ', getItem)

    return await getItem()
}

export const RemoveItem = async ({ key = JWT_KEY }) => {
    const { removeItem } = useAsyncStorage(key)
    try {
        await removeItem()
        return true
    } catch (error) {
        return false
    }
}

export const IsValidToken = async () => {
    const { getItem } = useAsyncStorage(JWT_KEY)
    const token = await getItem()
    if (![undefined, null, ''].includes(token)) {
        try {
            const current = jwtDecode(token || '')
            return current.exp >= Math.round(new Date().getTime() / 1000)
        } catch (e) {
            return false
        }
    } else return false
}

export const ClearData = async () => await AsyncStorage.clear()
