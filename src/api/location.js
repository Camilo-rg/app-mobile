import { Query } from './core/api'

export const getMunicipalities = async () =>
    Query({ url: 'location/municipalities' })

export const getDepartments = async () => Query({ url: 'location/departments' })

export const getMunicipalitiesByDepartment = async departmentId =>
    Query({ url: `location/municipalities/${departmentId}` })

export default { getMunicipalities, getDepartments, getMunicipalitiesByDepartment }
