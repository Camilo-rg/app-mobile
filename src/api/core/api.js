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
const Query2 = async ({ url }) => {
  return fetch(url, { method: 'GET', ...getHeader() })
    .then(async res => {
      const data = await res.json()
      return data
    })
    .catch(error => error)
}

const Mutation = async ({ url, body, params, method }) => {
  const newUrl = getUrl({ url, params })
  console.warn('Sending request to:', newUrl)

  // Determinar si el body es FormData
  const isFormData = body instanceof FormData

  // Obtener los headers usando getHeader
  const { headers } = getHeader(await GetItem({}), isFormData)

  // Si es FormData, eliminar el Content-Type para que el navegador lo establezca automáticamente
  // De lo contrario, establecer Content-Type a application/json (como antes)
  const requestHeaders = !isFormData ? headers : { ...headers }

  console.log('Request Headers:', requestHeaders)
  if (isFormData && requestHeaders['Content-Type']) {
    delete requestHeaders['Content-Type']
  }

  return Promise.race([
    fetch(newUrl, {
      method,
      headers,
      body: isFormData ? body : JSON.stringify(body),
    }),
    new Promise((_res, rej) =>
      setTimeout(() => rej({ payload: { error: 'TIMEOUT' } }), MAX_TIME_FETCH)
    ),
  ])
    .then(async res => {
      //console.warn('Response status:', res.status)
      if (res.status === 401) {
        store.dispatch(logout())
        return res
      }
      const responseData = await res.json()
      //console.warn('Response data:', responseData)
      return responseData
    })
    .catch(err => {
      console.error('Request error:', err)
      return err
    })
}

export { Query, Mutation, Query2 }
