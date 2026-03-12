import { Public } from '../routes/public'
import { Private } from '../routes/private'

import useAuth from '../hooks/useAuth'

export const StackNavigator = () => {
  const { authentication } = useAuth()

  return authentication ? <Private /> : <Public />
}
