import { Mutation } from './core/api'

const signUpPlayer = body => Mutation({ method: 'post', url: 'player/create', body })

export default { signUpPlayer }
