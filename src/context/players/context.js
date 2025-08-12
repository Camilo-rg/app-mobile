import { createContext } from 'react'

import { initialState } from './reducer'

export const PlayerContext = createContext(initialState)
