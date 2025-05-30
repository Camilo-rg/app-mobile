import { useContext } from 'react'

import { ActivitiesContext } from '../context/ActivitiesContext'

//sacar el contexto
export const useContextActivities = () => {
  const context = useContext(ActivitiesContext)

  if (!context)
    throw new Error('useCategories must be used within a CategoriesProvider')

  return context
}
