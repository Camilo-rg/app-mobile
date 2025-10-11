import { useFormik } from 'formik'
import { useEffect } from 'react'
import { View } from 'react-native'

import Steps from '../../../components/Steps'
import { StepContent } from './components/StepContent'
import { ButtonsNavigation } from './components/ButtonsNavigation'
import { ImgBackground } from '../../../components/ImgBackground/ImgBackground'

import api from '../../../api'
import useIntl from '../../../hooks/useIntl'
import useStep from '../../../hooks/useStep/useStep'
import { usePlayers } from '../../../hooks/usePlayers'
import { useMutation } from '../../../hooks/useMutation'
import { RP } from '../../../utils/constants/routes.constants'
import { formatForm } from '../../../utils/functions/formatForm'
import { headerShows } from '../../../utils/functions/headerShows'
import { SignPlayerSchema, initialValues } from './sign.validation'
import { HTTP_STATUS_CODE } from '../../../utils/constants/http.constants'
import { successMessage } from '../../../utils/notifications/message.actions'
import { errorNotification } from '../../../utils/notifications/notification.action'

import { styles } from './styles'

export const SignUpPlayer = ({ navigation }) => {
  const { refetch } = usePlayers()
  const { formatMessage } = useIntl()

  const steps = useStep()

  /*llega data, variables 
    {"data": {"message": "Se ha creado exitosamente el jugador!", "payload": {}, 
              "status": "success", "statusCode": 201}
  }, */
  const onCompleted = ({ data }) => {
    const { statusCode, message } = data
    if (statusCode === HTTP_STATUS_CODE.CREATED) {
      refetch()
      successMessage(message)
      return navigation.navigate(RP.listPlayers)
    }
    errorNotification(`Error encontrado: ${message}`)
  }

  const onError = err => console.error('Error submitting form:', err)

  const [mutation] = useMutation(
    { functionFetch: api.player.signUpPlayer },
    { onCompleted, onError }
  )

  const especialCases = values => (values.yes ? { ...values } : { yes: false })

  const handleOnSubmit = value => {
    const {
      intelligenceTest,
      presentsPsychiatricDiagnosis,
      presentsNeurologicalDiagnosis,
      useMedications,
      birthDate,
      ...values
    } = value

    try {
      const newValue = formatForm({
        ...values,
        birthDate: birthDate.split('/').reverse().join('-'),
        intelligenceTest: especialCases(intelligenceTest),
        presentsPsychiatricDiagnosis: especialCases(presentsPsychiatricDiagnosis),
        presentsNeurologicalDiagnosis: especialCases(presentsNeurologicalDiagnosis),
        useMedications: especialCases(useMedications),
      })
      return mutation(newValue)
    } catch (error) {
      console.error('Error submitting form:', error)
    }
  }

  const form = useFormik({
    initialValues,
    validationSchema: SignPlayerSchema[steps.currentStep],
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit: value => handleOnSubmit(value),
  })

  useEffect(() => headerShows(navigation), [])

  const onNext = () =>
    steps.nextStep(
      SignPlayerSchema[steps.currentStep],
      form.values,
      form.setErrors,
      form.setTouched
    )

  const onFinish = () => (steps.isLastStep ? form.handleSubmit() : onNext())

  return (
    <ImgBackground title={formatMessage({ id: 'text.signPlayer' })}>
      <Steps steps={steps.steps} currentStep={steps.currentStep} />
      <View style={styles.content}>
        <StepContent styles={styles} {...form} currentStep={steps.currentStep} />
        <ButtonsNavigation styles={styles} {...steps} onFinish={onFinish} />
      </View>
    </ImgBackground>
  )
}

export default SignUpPlayer
