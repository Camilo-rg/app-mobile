import { Mutation } from './core/api'

const login = body => Mutation({ method: 'post', url: 'auth/login', body })

export default { login }
