import { getHeader, getUrl } from '../../utils/api/api.utils'
import store from '../../store/Store'
import { logout } from '../../services/Auth/auth.slice'
import { GetItem } from '../../utils/storage'
import { MAX_TIME_FETCH } from '../../utils/constants/environment.constants'

const Query = async ({ url, params }) => {
    const newUrl = getUrl({ url, params })
    return fetch(newUrl, { method: 'GET', ...getHeader(await GetItem({})) })
        .then(async res => {
            if (res.status === 401) {
                store.dispatch(logout())
                return res
            }
            res = await res.json()
            return res
        })
        .catch(error => error)
}

const Mutation = async ({ url, body, params, method }) => {
    const newUrl = getUrl({ url, params })
    console.warn(newUrl)
    return Promise.race([
        fetch(newUrl, {
            method,
            ...getHeader(await GetItem({})),
            body: JSON.stringify(body),
        }),
        new Promise((_res, rej) =>
            setTimeout(() => rej({ payload: { error: 'TIMEOUT' } }), MAX_TIME_FETCH)
        ),
    ])
        .then(async res => {
            console.warn('==> start ', res)
            if (res.status === 401) {
                store.dispatch(logout())
                return res
            }
            res = await res.json()
            console.warn('==> end ', res)
            return res
        })
        .catch(err => err)
}

export { Query, Mutation }
