import { URL_API } from '../constants/environment.constants'

export const getHeader = (token, formData = false) => {
  const isToken = token !== null && { Authorization: `Bearer ${token}` }
  const content = formData ? {} : { 'Content-Type': 'application/json' }
  return {
    headers: {
      Accept: 'application/json',
      ...content,
      'Access-Control-Allow-Origin': 'https://javascript.info',
      ...isToken,
    },
  }
}

export const getUrl = ({ url, params }) => {
  const _url = new URL(`${URL_API}/${url}`)
  if (params) {
    Object.keys(params).forEach(key => _url.searchParams.append(key, params[key]))
  }
  return _url
}
