import { PlayerContext } from './context.js'

export const PlayerProvider = ({ children, values }) => (
  <PlayerContext.Provider value={values}>{children}</PlayerContext.Provider>
)
