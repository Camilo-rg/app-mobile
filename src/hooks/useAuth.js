import { useState } from 'react'
import { useSelector } from 'react-redux'

export const useAuth = () => {
    const [auth, setAuth] = useState(false)

    const { authentication, ...data } = useSelector(state => state.Auth)
    console.log(auth)
    if (typeof authentication === 'object') {
        authentication.then(res => setAuth(res))
        return { authentication: auth, ...data }
    }

    return { authentication, ...data }
}

export default useAuth
