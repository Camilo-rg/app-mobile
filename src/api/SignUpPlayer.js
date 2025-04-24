import { Mutation } from './core/api'

const players = () => Mutation({ method: 'get', url: 'players/find-by-user' })

const playersByUser = () => Mutation({ method: 'get', url: 'players/find-by-user' })

const signUpPlayer = body => Mutation({ method: 'post', url: 'player/create', body })

export default { signUpPlayer, players, playersByUser }
