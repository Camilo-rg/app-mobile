import { useEffect, useMemo, useReducer } from 'react'

import api from '../../api'
import { useQuery } from '../../hooks/useQuery'

import {
  initialState,
  PlayerProvider,
  playerReducer,
  PlayerActions,
} from '../../context/players/'

export const PlayerWrapper = ({ children }) => {
  const [state, dispatch] = useReducer(playerReducer, initialState)
  const {
    data: players,
    loading,
    refetch,
  } = useQuery({
    functionFetch: api.player.playersByUser,
  })

  useEffect(() => {
    if (players.status === 'success') {
      dispatch({ type: PlayerActions.SET_PLAYERS, payload: players.payload })
    }
  }, [players])

  const values = useMemo(() => ({ ...state, loading, dispatch, refetch }), [state])

  return <PlayerProvider values={values}>{children}</PlayerProvider>
}
