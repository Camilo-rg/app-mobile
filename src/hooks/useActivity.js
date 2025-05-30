import { useContextActivities } from './useContextActivities'

export const useActivity = () => {
  const { data } = useContextActivities()

  const getActivity = (phaseName, activityNumber) => {
    if (!phaseName || !activityNumber)
      throw new Error(
        `parameters were not passed, phaseName => ${phaseName} | activityNumber => ${activityNumber}`
      )

    const phase = data[phaseName] || []

    if (!phase) throw new Error(`Phase "${phaseName}" does not exist`)

    const activity = phase?.find(e => e.indexActivity === activityNumber)

    if (!activity)
      throw new Error(
        `Activity ${activityNumber} does not exist in phase "${phaseName}"`
      )

    return activity
  }

  return { getActivity }
}
