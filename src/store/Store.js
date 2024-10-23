import { logger } from 'redux-logger'
import { configureStore } from '@reduxjs/toolkit'
import createSagaMiddleware from 'redux-saga'

import rootSaga from './Sagas'
import appReducer from './Reducers'
import { IS_DEV } from '../utils/constants/environment.constants'

const sagaMiddleware = createSagaMiddleware()

const middleware = IS_DEV ? [sagaMiddleware, logger] : [sagaMiddleware]

export const Store = configureStore({
    reducer: appReducer,
    devTools: true,
    middleware: getDefaultMiddleware => getDefaultMiddleware().concat(middleware),
})

export default Store

sagaMiddleware.run(rootSaga)
