import axios from 'axios'

const url = 'https://polite-hairs-divide.loca.lt/api'

const Api = async ({ method = 'get', path, body }) => {
    if (method === 'get') return await axios.get(`${url}${path}`)
    return await axios[method](`${url}${path}`, body)
}

export default Api
