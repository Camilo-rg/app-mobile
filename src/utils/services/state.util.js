import { GetItem, IsValidToken } from "../storage"

export const baseState = { error: false, loading: false }

export const defaultState = {
    ...baseState,
    authentication: false,//verification token
    error: false,
    loading: false,
    message: '',
    success: false,
    token: '', //the token
    user: '',
}

export const getInitialState = () => {
    const data = GetItem({})

    if (!data) return defaultState
    console.warn(data.message)

    return data.success ? JSON.parse(data.data) : defaultState

}