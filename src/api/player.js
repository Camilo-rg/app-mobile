import { Mutation, Query } from './core/api'

const players = () => Mutation({ url: 'player/find-by-user' })

const playersByUser = () => Query({ url: 'player/find-by-user' })

const signUpPlayer = body => Query({ method: 'post', url: 'player/create', body })

export default { signUpPlayer, players, playersByUser }
