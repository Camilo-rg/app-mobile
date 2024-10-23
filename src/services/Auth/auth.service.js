import api from '../../api'
import { useMutation } from '../../hooks/api/useMutation'

export const loginService = ({ onCompleted }) => {
    const mutation = useMutation({ functionFetch: api.auth.login }, { onCompleted })
    return { ...mutation }
}
