import { put, takeLatest, all } from 'redux-saga/effects'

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
        console.warn('here => ', res)
        if (res && res.status === ENUM_STATUS.success && res?.payload) {
            yield put(
                loginSuccess({
                    token: res.payload.token,
                    message: res.message,
                    success: true,
                    menu: res.payload.menu,
                    fullName: res.payload.fullName,
                    username: res.payload.username,
                })
            )
            SaveItem({ newItem: res?.payload.token })
            successMessage(res.message)
        } else {
            yield put(loginFailed({ error: true, message: res.message }))
            errorMessage(res.message)
        }
    } catch (e) {
        yield put(loginFailed({ error: true, message: e.message }))
    }
}

const handleLogout = () => ClearData()

function* ActionWatcher() {
    yield takeLatest(login, fetchLogin)
    yield takeLatest(logout, handleLogout)
}

export default function* AuthSaga() {
    yield all([ActionWatcher()])
}
