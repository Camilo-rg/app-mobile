import { Query } from './core/api'

const getPhases = async () => Query({ url: 'phases' })

export default { getPhases }
