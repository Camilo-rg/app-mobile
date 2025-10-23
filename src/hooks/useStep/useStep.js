import { useState } from 'react'
import useIntl from '../useIntl'

export const useStep = () => {
  const { formatMessage } = useIntl()

  const steps = [
    formatMessage({ id: 'text.personalInformation' }),
    formatMessage({ id: 'text.educationAndSocioeconomicInformation' }),
    formatMessage({ id: 'text.medicalInformation' }),
  ]

  const [currentStep, setCurrentStep] = useState(0)

  const isLastStep = currentStep === steps.length - 1

  const isFirstStep = currentStep === 0

  const nextStep = async (validationSchema, values, setErrors, setTouched) => {
    try {
      await validationSchema.validate(values, { abortEarly: false }) // Valida el step actual
      setCurrentStep(currentStep + 1) // Si pasa, avanza de step
    } catch (err) {
      if (err.inner) {
        const errors = err.inner.reduce((acc, curr) => {
          acc[curr.path] = curr.message
          return acc
        }, {})
        setErrors(errors) // Actualiza los errores de Formik
        setTouched(
          Object.keys(errors).reduce((acc, key) => {
            acc[key] = true
            return acc
          }, {})
        ) // Marca los campos como "tocados"
      }
    }
  }

  const prevStep = () =>
    setCurrentStep(current => (current > 0 ? current - 1 : current))

  const resetSteps = () => setCurrentStep(0)

  return {
    currentStep,
    isLastStep,
    isFirstStep,
    nextStep,
    prevStep,
    resetSteps,
    steps,
  }
}

export default useStep
