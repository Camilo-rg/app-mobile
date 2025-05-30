import { Query } from './core/api'

const getGenders = () => Query({ url: 'default-data/genders' })

export default { getGenders }
