import { Mutation, Query2 } from './core/api'

const login = body => Mutation({ method: 'post', url: 'auth/login', body })

const test = () => Query2({ url: 'https://api.restful-api.dev/objects' })

export default { login, test }
