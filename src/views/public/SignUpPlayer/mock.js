import i18next from 'i18next'

export const formatMessage = ({ id, objVars }) =>
    objVars ? i18next.t(id, objVars) : i18next.t(id)

export const DataStep2 = [
    {
        id: 0,
        name: 'typeSchool',
        label: 'Type School',
        data: [
            { id: 1, label: 'Casa', value: 'Casa' },
            { id: 2, label: 'Instituto', value: 'Instituto' },
            { id: 3, label: 'Escolar', value: 'Escolar' },
        ],
    },
    {
        id: 1,
        name: 'educationLevel',
        label: 'Education Level',
        data: [
            {
                id: 1,
                label: 'Educación Pré-escolar',
                value: 'Educación Pré-escolar',
            },
            { id: 2, label: 'Educación Primária', value: 'Educación Primária' },
            { id: 3, label: 'Educación Secundario', value: 'Educación Secundario' },
            { id: 4, label: 'Educación Media', value: 'Educación Media' },
            { id: 5, label: 'Educación Superior', value: 'Educación Superior' },
        ],
    },
    {
        id: 2,
        name: 'socioeconomicStratum',
        label: 'Socioeconomic Stratum',
        data: [
            { id: 1, label: 'Bajo-bajo', value: 'Bajo-bajo' },
            { id: 2, label: 'Bajo', value: 'Bajo' },
            { id: 3, label: 'Medio-bajo', value: 'Medio-bajo' },
            { id: 4, label: 'Medio', value: 'Medio' },
            { id: 5, label: 'Medio-alto', value: 'Medio-alto' },
            { id: 6, label: 'Alto', value: 'Alto' },
        ],
    },
]
