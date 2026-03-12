export const baseState = { error: false, loading: false }

export const defaultState = {
  ...baseState,
  authentication: false,
  error: false,
  loading: false,
  message: '',
  success: false,
  token: '',
  user: '',
  fullName: '',
}

export const getInitialState = () => {
  return defaultState
}
