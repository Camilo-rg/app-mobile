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
import { createSignUpSchema, initialValues } from './sign.validation'
import { HTTP_STATUS_CODE } from '../../../utils/constants/http.constants'
import {
  errorMessage,
  successMessage,
} from '../../../utils/notifications/message.actions'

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
    console.log('StatusCode: ', statusCode)
    console.log('201 => ', HTTP_STATUS_CODE.CREATED)
    if (statusCode === HTTP_STATUS_CODE.CREATED) {
      refetch()
      successMessage(message)
      return navigation.navigate(RP.listPlayers)
    }
    return errorMessage(message)
  }

  const onError = err => console.error('Error submitting form:', err)

  const [mutation] = useMutation(
    { functionFetch: api.player.signUpPlayer },
    { onCompleted, onError },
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
      console.log('Error: ', error)
      errorMessage(error)
    }
  }

  const schema = createSignUpSchema(formatMessage)

  const form = useFormik({
    initialValues,
    validationSchema: schema[steps.currentStep],
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit: value => handleOnSubmit(value),
  })

  useEffect(() => headerShows(navigation), [])

  const onNext = () =>
    steps.nextStep(
      schema[steps.currentStep],
      form.values,
      form.setErrors,
      form.setTouched,
    )
  //(steps.isLastStep ? form.handleSubmit() : onNext())
  const onFinish = () => {
    console.log('Step: ', steps)
    console.log('FORM: ', form.handleSubmit())
    return steps.isLastStep ? form.handleSubmit() : onNext()
  }

  return (
    <ImgBackground title={formatMessage({ id: 'title.signPlayer' })}>
      <Steps steps={steps.steps} currentStep={steps.currentStep} />
      <View style={styles.content}>
        <StepContent styles={styles} {...form} currentStep={steps.currentStep} />
        <ButtonsNavigation styles={styles} {...steps} onFinish={onFinish} />
      </View>
    </ImgBackground>
  )
}

export default SignUpPlayer
