import { useContext } from 'react'

import { PlayerContext } from '../context/players'

/** return { activePlayers, players, loading, dispatch } */
export const usePlayers = () => {
  const context = useContext(PlayerContext)

  if (!context)
    throw new Error('useContextPlayers must be used within a PlayerProvider')

  return context
}
