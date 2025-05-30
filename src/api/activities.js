import { Query } from './core/api'

export const getActivities = () => Query({ url: 'activities' })

export default { getActivities }
