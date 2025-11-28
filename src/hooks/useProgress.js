import { Alert } from 'react-native'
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

  //propiedades que recibe la funcion
  //console.log('Jugador activo en useProgress:', activePlayer)
  const submitProgress = ({
    _idActivity,
    approved,
    score,
    startedAt,
    endedAt,
    numberOfErrors,
  }) => {
    if (!activePlayer || !activePlayer._id) {
      Alert('Por favor selecciona un jugador antes de jugar')
      console.error('❌ ERROR CRÍTICO: No hay jugador activo')
      return Promise.reject(new Error('No hay jugador activo'))
    }
    return mutation({
      //body que se envia a la API
      _idPlayer: activePlayer._id,
      _idActivity,
      approved,
      score,
      startedAt,
      endedAt,
      numberOfErrors,
    })
  }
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
