import { put, takeLatest, all, call } from 'redux-saga/effects'

import api from '../../api'
import { ClearData, SaveItem } from '../../utils/storage'
import { ENUM_STATUS } from '../../utils/constants/status.enum'
import { login, loginSuccess, loginFailed, logout } from './auth.slice'
import {
  errorMessage,
  successMessage,
} from '../../utils/notifications/message.actions'

function* fetchLogin({ payload }) {
  console.warn(payload)
  try {
    const res = yield api.auth.login({
      ...payload,
      device: 'Mobile',
    })
    if (res && res.status === ENUM_STATUS.success && res?.payload) {
      // Guardar el token de forma asíncrona pero esperando a que termine
      yield call(SaveItem, { newItem: res.payload.token })
      
      yield put(
        loginSuccess({
          token: res.payload.token,
          message: res.message,
          success: true,
          fullName: res.payload.fullName,
          username: res.payload.username,
        })
      )
      successMessage(res.message)
    } else {
      yield put(loginFailed({ error: true, message: res.message }))
      errorMessage(res.message)
    }
  } catch (e) {
    yield put(loginFailed({ error: true, message: e.message }))
  }
}

function* handleLogout() {
  yield call(ClearData)
}

function* ActionWatcher() {
  yield takeLatest(login, fetchLogin)
  yield takeLatest(logout, handleLogout)
}

export default function* AuthSaga() {
  yield all([ActionWatcher()])
}
