const MAX_AGE_YEARS = 120

const today = new Date()

const getMaximumDate = () =>
  new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23, 59, 59, 999)

const getMinimumDate = () =>
  new Date(today.getFullYear() - MAX_AGE_YEARS, today.getMonth(), today.getDate())

const getDateFromValue = value =>
  value
    ? new Date(value.split('/').reverse().join('-'))
    : new Date(today.getFullYear() - 25, today.getMonth(), today.getDate())

export { getMaximumDate, getMinimumDate, getDateFromValue }
