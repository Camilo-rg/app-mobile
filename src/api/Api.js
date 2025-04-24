import axios from 'axios'

const url = 'http://192.168.1.56:8550/api'

const Api = async ({ method = 'get', path, body }) => {
    if (method === 'get') return await axios.get(`${url}${path}`)
    return await axios[method](`${url}${path}`, body)
}

export default Api
