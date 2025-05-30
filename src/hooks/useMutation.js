import { useState } from 'react'
import { errorNotification } from '../utils/notifications/notification.action'
import { ENUM_STATUS } from '../utils/constants/status.enum'
import { VALIDATE_CASES } from '../utils/constants/http.constants'

export const useMutation = (
    { functionFetch },
    { onCompleted, cancelError, onError }
) => {
    const [req, setReq] = useState({
        loading: false,
        error: false,
        data: [],
    })
    const execFunction = async variables => {
        setReq({ loading: true, error: false, data: {} })
        try {
            const data = await functionFetch(variables)

            if (
                VALIDATE_CASES.includes(data.statusCode) &&
                data.status === ENUM_STATUS.success
            ) {
                setReq({ data, loading: false })
                if (onCompleted) onCompleted({ data, variables })

                return data
            } else {
                setReq({ loading: false, error: data })
                if (onError && data.status === 'error') onError(data)
                return undefined
            }
        } catch (error) {
            if (!cancelError) return errorNotification(error.message)
            setReq({ loading: false, error: true, data: {} })
            if (onError) return onError(error)
            return undefined
        }
    }

    return [execFunction, { ...req }]
}
