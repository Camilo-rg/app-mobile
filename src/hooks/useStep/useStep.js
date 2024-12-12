import { useState } from 'react'

export const useStep = steps => {
    const [currentStep, setCurrentStep] = useState(0)

    const isLastStep = currentStep === steps.length - 1

    const isFirstStep = currentStep === 0

    const nextStep = () =>
        setCurrentStep(current => (!isLastStep ? current + 1 : current))

    const prevStep = () =>
        setCurrentStep(current => (!isLastStep ? current - 1 : current))

    const resetSteps = () => setCurrentStep(0)

    return {
        currentStep,
        isLastStep,
        isFirstStep,
        nextStep,
        prevStep,
        resetSteps,
    }
}

export default useStep
