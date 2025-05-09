import { useEffect, useState } from 'react'
import { errorNotification } from '../utils/notifications/notification.action'
import { VALIDATE_CASES } from '../utils/constants/http.constants'

const useQuery = (
    { functionFetch },
    { cancelFirstEffect, cancelError, onError, variables } = {}
) => {
    const [req, setReq] = useState({
        data: [],
        loading: false,
        error: false,
    })

    useEffect(() => {
        if (!cancelFirstEffect) getData()
    }, [cancelFirstEffect])

    const getData = async newVariables => {
        const fetchVariables = newVariables ?? variables
        setReq({ data: {}, loading: true, error: false })
        try {
            const data = await functionFetch(fetchVariables)
            if (VALIDATE_CASES.includes(data.statusCode)) {
                setReq({ data, loading: false })
                return data
            } else {
                setReq({ data: {}, loading: false, error: true })
                return undefined
            }
        } catch (error) {
            if (!cancelError) errorNotification(error)
            setReq({ data: {}, loading: false, error: true })
            if (onError) onError(error)
        }
    }

    return { ...req, refetch: getData }
}

export { useQuery }
