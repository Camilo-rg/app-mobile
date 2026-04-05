import { Text, View } from 'react-native'

import { StepOne, StepThree, StepTwo } from '../../../../components/Steps'

import { getStepValues } from '../../../../utils/functions/getStepValues'
import { Loading } from '../../../../components/Loading/Loading'

export const StepContent = ({
  styles,
  errors,
  touched,
  handleBlur,
  handleChange,
  setFieldValue,
  setFieldTouched,
  currentStep,
  values,
  isSubmitLoading,
}) => {
  const renderStepContent = () => {
    const stepValues = getStepValues(currentStep, values)
    const stepErrors = {}
    const stepTouched = {}

    Object.keys(stepValues).forEach(key => {
      if (touched[key]) stepTouched[key] = touched[key]
      if (errors[key]) stepErrors[key] = errors[key]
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
            setFieldValue={setFieldValue}
          />
        )

      default:
        return <Text>Unknown Steps</Text>
    }
  }

  return (
    <View style={styles.stepContentWrap}>
      {renderStepContent()}
      {isSubmitLoading ? <Loading /> : null}
    </View>
  )
}
