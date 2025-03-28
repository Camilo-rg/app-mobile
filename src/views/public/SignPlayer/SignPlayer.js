import { useFormik } from 'formik'
import React, { useEffect } from 'react'
import { AntDesign } from '@expo/vector-icons'
import { View, TouchableOpacity, Text } from 'react-native'

import Steps from '../../../components/Steps'
import Titles from '../../../components/Titles/Titles'
import { StepOne, StepTwo, StepThree } from '../../../components/Steps'

import useIntl from '../../../hooks/useIntl'
import useStep from '../../../hooks/useStep/useStep'
import { headerShows } from '../../../utils/functions/headerShows'
import { SignPlayerSchema, initialValues } from './sign.validation'

import { styles } from './styles'
import { useMutation } from '../../../hooks/useMutation'
import api from '../../../api'

export const SignPlayer = ({ navigation }) => {
    const { formatMessage } = useIntl()
    const steps = [
        formatMessage({ id: 'text.personalInformation' }),
        formatMessage({ id: 'text.educationAndSocioeconomicInformation' }),
        formatMessage({ id: 'text.medicalInformation' }),
    ]
    const { currentStep, nextStep, prevStep, isLastStep, isFirstStep } =
        useStep(steps)
    const onCompleted = () => console.log('success', data)
    const onError = () => console.log('Fail', error)
    const [mutation, { loading, error, data }] = useMutation(
        { functionFetch: api.signUp.signUpPlayer },
        onCompleted,
        onError
    )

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
        onSubmit: value => {
            mutation({ ...values, value })
        },
    })

    useEffect(() => headerShows(navigation), [])

    const onPrev = () => prevStep()

    const onNext = () =>
        nextStep(SignPlayerSchema[currentStep], values, setErrors, setTouched)

    const onFinish = () => (isLastStep ? handleSubmit() : onNext())

    const renderStepContent = () => {
        switch (currentStep) {
            case 0:
                return (
                    <StepOne
                        values={values}
                        errors={errors}
                        touched={touched}
                        onBlur={handleBlur}
                        handleChange={handleChange}
                    />
                )
            case 1:
                return (
                    <StepTwo
                        values={values}
                        errors={errors}
                        touched={touched}
                        handleChange={handleChange}
                        setFieldValue={setFieldValue}
                        setFieldTouched={setFieldTouched}
                    />
                )
            case 2:
                return (
                    <StepThree
                        styles={styles}
                        values={values}
                        errors={errors}
                        touched={touched}
                        handleChange={handleChange}
                        handleBlur={handleBlur}
                    />
                )

            default:
                return <Text>Unknown Steps</Text>
        }
    }

    return (
        <View style={styles.container}>
            <Titles
                title={formatMessage({
                    id: 'text.signPlayer',
                    objVars: formatMessage({ id: 'text.signPlayer' }),
                })}
                style={styles.title}
            />
            <Steps steps={steps} currentStep={currentStep} />
            <View style={styles.content}>{renderStepContent()}</View>
            <View style={styles.navigation}>
                <TouchableOpacity onPress={onPrev}>
                    <AntDesign
                        name='leftcircleo'
                        size={24}
                        color={isFirstStep ? 'gray' : 'black'}
                        disable={isFirstStep}
                    />
                </TouchableOpacity>
                <TouchableOpacity onPress={onFinish}>
                    {isLastStep ? (
                        <AntDesign name='checkcircleo' size={24} color='black' />
                    ) : (
                        <AntDesign name='rightcircleo' size={24} color='black' />
                    )}
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default SignPlayer

/* {
    "comorbidity": true,
    "familyHistory": "string",
    "intelligenceTest": {
      "yes": true,
      "description": "string"
    },
    "presentsPsychiatricDiagnosis": {
      "yes": true,
      "description": "string"
    },
    "presentsNeurologicalDiagnosis": {
      "yes": true,
      "description": "string"
    },
    "useMedications": {
      "yes": true,
      "whichOnes": "string",
      "dosage": "string",
      "timeUsing": "string"
    },
  }
   */
