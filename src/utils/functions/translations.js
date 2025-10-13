import i18next from 'i18next'

export const formatMessage = ({ id, objVars }) =>
  objVars ? i18next.t(id, objVars) : i18next.t(id)
