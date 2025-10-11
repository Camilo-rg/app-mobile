import { useFormik } from 'formik'
import { useEffect } from 'react'
import { AntDesign } from '@expo/vector-icons'
import { View, TouchableOpacity } from 'react-native'

import Steps from '../../../components/Steps'
import { StepContent } from './components/StepContent'
import { ImgBackground } from '../../../components/ImgBackground/ImgBackground'

import api from '../../../api'
import useIntl from '../../../hooks/useIntl'
import useStep from '../../../hooks/useStep/useStep'
import { useMutation } from '../../../hooks/useMutation'
import { RP } from '../../../utils/constants/routes.constants'
import { formatForm } from '../../../utils/functions/formatForm'
import { headerShows } from '../../../utils/functions/headerShows'
import { SignPlayerSchema, initialValues } from './sign.validation'

import { styles } from './styles'
import { HTTP_STATUS_CODE } from '../../../utils/constants/http.constants'
import { usePlayers } from '../../../hooks/usePlayers'
import { successMessage } from '../../../utils/notifications/message.actions'
import { errorNotification } from '../../../utils/notifications/notification.action'

export const SignUpPlayer = ({ navigation }) => {
  const { formatMessage } = useIntl()
  const { refetch } = usePlayers()
  const { steps, currentStep, nextStep, prevStep, isLastStep, isFirstStep } =
    useStep()

  const onCompleted = ({ data }) => {
    /*llega data, variables 
    "data": {
    "message": "Se ha creado exitosamente el jugador!", 
    "payload": {}, 
    "status": "success", 
    "statusCode": 201
  }, */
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

    const tests = {
      intelligenceTest: especialCases(intelligenceTest),
      presentsPsychiatricDiagnosis: especialCases(presentsPsychiatricDiagnosis),
      presentsNeurologicalDiagnosis: especialCases(presentsNeurologicalDiagnosis),
      useMedications: especialCases(useMedications),
    }

    try {
      const newValue = formatForm({
        ...values,
        birthDate: birthDate.split('/').reverse().join('-'),
        ...tests,
      })
      return mutation(newValue)
    } catch (error) {
      console.error('Error submitting form:', error)
    }
  }
  const {
    handleChange,
    handleBlur,
    values,
    errors,
    touched,
    handleSubmit,
    setFieldValue,
    setFieldTouched,
    setTouched,
    setErrors,
  } = useFormik({
    initialValues,
    validationSchema: SignPlayerSchema[currentStep],
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit: value => handleOnSubmit(value),
  })

  useEffect(() => headerShows(navigation), [])

  const onPrev = () => prevStep()

  const onNext = () => {
    nextStep(SignPlayerSchema[currentStep], values, setErrors, setTouched)
  }

  const onFinish = () => (isLastStep ? handleSubmit() : onNext())

  return (
    <ImgBackground title={formatMessage({ id: 'text.signPlayer' })}>
      <Steps steps={steps} currentStep={currentStep} />
      <View style={styles.content}>
        <StepContent
          styles={styles}
          errors={errors}
          values={values}
          touched={touched}
          handleBlur={handleBlur}
          currentStep={currentStep}
          handleChange={handleChange}
          setFieldValue={setFieldValue}
          setFieldTouched={setFieldTouched}
        />
        <View style={styles.navigation}>
          <TouchableOpacity onPress={onPrev}>
            <AntDesign
              name='leftcircleo'
              size={48}
              color={isFirstStep ? 'gray' : 'green'}
              disable={isFirstStep}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={onFinish}>
            {isLastStep ? (
              <AntDesign name='checkcircleo' color='black' style={styles.icon} />
            ) : (
              <AntDesign name='rightcircleo' color='black' style={styles.icon} />
            )}
          </TouchableOpacity>
        </View>
      </View>
    </ImgBackground>
  )
}

export default SignUpPlayer
