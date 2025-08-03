import api from '../../api'
import { useQuery } from '../../hooks/useQuery'
import { ActivitiesProvider } from '../../context/activities/ActivitiesProvider'

const PrivateWrapper = ({ children }) => {
  const { data } = useQuery({
    functionFetch: api.activities.getActivities,
  })
  const payload = data?.payload ?? []

  return <ActivitiesProvider data={{ ...payload }}>{children}</ActivitiesProvider>
}

export default PrivateWrapper
