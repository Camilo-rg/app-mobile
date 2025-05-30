import { Public } from '../routes/public'
import { Private } from '../routes/private'

import useAuth from '../hooks/useAuth'
import { AUTH } from '../utils/constants/redux.constants'

export const StackNavigator = () => {
  const { authentication } = useAuth({ reducer: AUTH })

  return authentication ? <Private /> : <Public />
}
