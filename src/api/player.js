import { Mutation, Query } from './core/api'

const players = () => Mutation({ url: 'players' })

const playersByUser = () => Query({ url: 'players/me' })

const signUpPlayer = body => Mutation({ method: 'post', url: 'players', body })

export default { signUpPlayer, players, playersByUser }
