import api from '../api'
import { useMutation } from './useMutation'
import { usePlayers } from './usePlayers'

const onError = err => console.error('Error submitting:', err)
const onCompleted = data => console.log('Progress submitted:', data)

export const useProgress = () => {
  const [mutation, { loading, data }] = useMutation(
    { functionFetch: api.progress.createProgress },
    { onCompleted, onError }
  )
  const { activePlayer } = usePlayers()
  //console.log('Jugador activo:', activePlayer)

  //propiedades que recibe la funcion
  const submitProgress = ({
    _idActivity,
    approved,
    score,
    startedAt,
    endedAt,
    numberOfErrors,
  }) =>
    mutation({
      //body que se envia a la API
      _idPlayer: activePlayer._id,
      _idActivity,
      approved,
      score,
      startedAt,
      endedAt,
      numberOfErrors,
    })
  //retorna la funcion y el estado de la mutacion
  return { submitProgress, loading, data }
}

/*llega data, variables 
    {"data": {"message": "Se ha creado exitosamente el jugador!", "payload": {}, 
              "status": "success", "statusCode": 201}
  }, */
/* const onCompleted = ({ data }) => {
    const { statusCode, message } = data
    if (statusCode === HTTP_STATUS_CODE.CREATED) {
      refetch()
      successMessage(message)
      return navigation.navigate(RP.listPlayers)
    }
    return errorMessage(message)
  } */
