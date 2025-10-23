import { Mutation } from './core/api'

const createProgress = body => Mutation({ method: 'post', url: 'progress', body })

export default { createProgress }
