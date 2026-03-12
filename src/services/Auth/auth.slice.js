import { createSlice } from '@reduxjs/toolkit'
import { AUTH } from '../../utils/constants/redux.constants'
import { defaultState, getInitialState } from '../../utils/services/state.util'
import { ClearData } from '../../utils/storage'

export const initialState = getInitialState()

export const AuthSlice = createSlice({
  name: AUTH,
  initialState,
  reducers: {
    login: state => ({
      ...state,
      error: false,
      loading: true,
      authentication: false,
    }),
    loginFailed: (state, { payload }) => ({
      ...state,
      authentication: false,
      error: payload.error,
      success: false,
      loading: false,
      message: payload.message,
      user: '',
    }),
    loginSuccess: (state, { payload }) => ({
      ...state,
      authentication: true,
      error: false,
      loading: false,
      success: payload.success,
      token: payload.token,
      message: payload.message,
      user: payload.username,
      fullName: payload.fullName,
    }),

    logout: state => {
      ClearData()
      return { ...state, ...defaultState }
    },
  },
})

export const { login, loginFailed, loginSuccess, logout } = AuthSlice.actions
export default AuthSlice.reducer
