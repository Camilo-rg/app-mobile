import { createSlice } from '@reduxjs/toolkit'
import { IsValidToken } from '../../utils/storage/storage'
import { AUTH } from '../../utils/constants/redux.constants'

export const initialState = {
    authentication: IsValidToken(), //verification token
    error: false,
    loading: false,
    message: '',
    success: false,
    token: '', //the token
    user: '',
}

export const AuthSlice = createSlice({
    name: AUTH,
    initialState,
    reducers: {
        login: (state, { payload }) => {
            return {
                ...state,
                error: false,
                loading: true,
                user: payload.username,
                authentication: false,
            }
        },
        loginFailed: (state, { payload }) => {
            return {
                ...state,
                authentication: false,
                error: payload.error,
                success: false,
                loading: false,
                message: payload.message,
                user: '',
            }
        },
        loginSuccess: (state, { payload }) => ({
            ...state,
            authentication: true,
            error: false,
            loading: false,
            success: payload.success,
            token: payload.token,
            message: payload.message,
        }),
        logout: state => {
            console.warn('here', payload)
            return { ...state, ...initialState }
        },
    },
})

export const { login, loginFailed, loginSuccess, logout } = AuthSlice.actions
export default AuthSlice.reducer
