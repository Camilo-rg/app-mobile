import { useSelector } from 'react-redux'
import { AUTH } from '../utils/constants/redux.constants'

export const useAuth = () => {
  return useSelector(state => state[AUTH])
}

export default useAuth
