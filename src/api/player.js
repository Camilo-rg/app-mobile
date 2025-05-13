import { Mutation, Query } from './core/api'

const players = () => Mutation({ url: 'player/find-by-user' })

const playersByUser = () => Query({ url: 'player/find-by-user' })

const signUpPlayer = body => Mutation({ method: 'post', url: 'player', body })

export default { signUpPlayer, players, playersByUser }
