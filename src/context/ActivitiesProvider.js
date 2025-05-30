import { ActivitiesContext } from './ActivitiesContext'

export const ActivitiesProvider = ({ children, data }) => {
  return (
    <ActivitiesContext.Provider value={{ data }}>
      {children}
    </ActivitiesContext.Provider>
  )
}
