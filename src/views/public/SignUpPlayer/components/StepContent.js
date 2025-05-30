import { Text } from 'react-native'

import { StepOne, StepThree, StepTwo } from '../../../../components/Steps'

import { getStepValues } from '../../../../utils/functions/getStepValues'

export const StepContent = ({ ...props }) => {
    const {
        styles,
        errors,
        touched,
        handleBlur,
        currentStep,
        handleChange,
        setFieldValue,
        setFieldTouched,
    } = props
    const renderStepContent = () => {
        const stepValues = getStepValues(currentStep)
        const stepErrors = {}
        const stepTouched = {}
        console.log(getStepValues(currentStep))

        Object.keys(stepValues).forEach(key => {
            if (errors[key]) stepErrors[key] = errors[key]
            if (touched[key]) stepTouched[key] = touched[key]
        })

        switch (currentStep) {
            case 0:
                return (
                    <StepOne
                        values={stepValues}
                        errors={stepErrors}
                        touched={stepTouched}
                        onBlur={handleBlur}
                        handleChange={handleChange}
                        setFieldValue={setFieldValue}
                        setFieldTouched={setFieldTouched}
                    />
                )
            case 1:
                return (
                    <StepTwo
                        values={stepValues}
                        errors={stepErrors}
                        touched={stepTouched}
                        handleChange={handleChange}
                        setFieldValue={setFieldValue}
                        setFieldTouched={setFieldTouched}
                    />
                )
            case 2:
                return (
                    <StepThree
                        styles={styles}
                        values={stepValues}
                        errors={stepErrors}
                        touched={stepTouched}
                        handleChange={handleChange}
                        handleBlur={handleBlur}
                    />
                )

            default:
                return <Text>Unknown Steps</Text>
        }
    }

    return <>{renderStepContent()}</>
}
