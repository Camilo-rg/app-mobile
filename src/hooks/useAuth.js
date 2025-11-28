import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'

export const useAuth = () => {
  const { authentication: authFromRedux, ...data } = useSelector(
    (state) => state.Auth
  )
  const [authentication, setAuthentication] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // This effect will run whenever the value from Redux changes.
    let isMounted = true

    const resolveAuth = async () => {
      try {
        // We are assuming authFromRedux can be a promise
        const authStatus = await authFromRedux
        if (isMounted) {
          setAuthentication(authStatus)
        }
      } catch (error) {
        if (isMounted) {
          setAuthentication(false) // Default to not authenticated on error
        }
        console.error('Authentication check failed', error)
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    // Check if the value is a promise-like object
    if (
      authFromRedux &&
      typeof authFromRedux.then === 'function'
    ) {
      setLoading(true)
      resolveAuth()
    } else {
      // If it's not a promise, it's a direct value (e.g., true/false after login)
      setAuthentication(authFromRedux)
      setLoading(false)
    }

    return () => {
      isMounted = false
    }
  }, [authFromRedux])

  // Return a loading state as well, so the navigator can wait if needed.
  // For now, we'll just return the resolved authentication status.
  // The StackNavigator will show Public routes until the promise resolves to true.
  return { authentication, ...data, loading }
}

export default useAuth
