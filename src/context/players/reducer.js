import { PlayerActions } from './actions'

export const initialState = {
  activePlayer: null,
  players: [],
  dispatch: action => action,
  loading: false,
  refetch: () => {},
}

export const playerReducer = (state, action) => {
  switch (action.type) {
    case PlayerActions.SET_PLAYERS:
      return { ...state, players: action.payload }
    case PlayerActions.SET_ACTIVE_PLAYER:
      return { ...state, activePlayer: action.payload }
    default:
      return state
  }
}
