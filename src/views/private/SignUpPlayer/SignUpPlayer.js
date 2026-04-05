import { useFormik } from 'formik'
import { useEffect, useState } from 'react'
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
  const steps = useStep()
  const { refetch } = usePlayers()
  const { formatMessage } = useIntl()
  const [isFinishing, setIsFinishing] = useState(false)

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
    setIsFinishing(false)
    return errorMessage(message)
  }

  const onMutationError = err => {
    setIsFinishing(false)
    console.error('Error submitting form:', err)
  }

  const [mutation, { loading: mutationLoading }] = useMutation(
    { functionFetch: api.player.signUpPlayer },
    { onCompleted, onError: onMutationError },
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
      throw error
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
  const onFinish = async () => {
    if (!steps.isLastStep) return onNext()

    if (isFinishing || mutationLoading) return

    setIsFinishing(true)

    try {
      await form.submitForm()
    } catch {
      setIsFinishing(false)
    }
  }

  const isSubmitLoading = steps.isLastStep && (isFinishing || mutationLoading)

  return (
    <ImgBackground title={formatMessage({ id: 'title.signPlayer' })}>
      <Steps steps={steps.steps} currentStep={steps.currentStep} />
      <View style={styles.content}>
        <StepContent
          styles={styles}
          {...form}
          currentStep={steps.currentStep}
          isSubmitLoading={isSubmitLoading}
        />
        <ButtonsNavigation
          styles={styles}
          {...steps}
          onFinish={onFinish}
          isSubmitLoading={isSubmitLoading}
        />
      </View>
    </ImgBackground>
  )
}

export default SignUpPlayer
