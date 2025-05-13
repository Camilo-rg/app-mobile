import { useFormik } from 'formik'
import React, { useEffect } from 'react'
import { AntDesign } from '@expo/vector-icons'
import { View, TouchableOpacity, Text } from 'react-native'

import Steps from '../../../components/Steps'
import { StepOne, StepTwo, StepThree } from '../../../components/Steps'
import { ImgBackground } from '../../../components/ImgBackground/ImgBackground'

import api from '../../../api'
import useIntl from '../../../hooks/useIntl'
import useStep from '../../../hooks/useStep/useStep'
import { useMutation } from '../../../hooks/useMutation'
import { headerShows } from '../../../utils/functions/headerShows'
import { SignPlayerSchema, initialValues } from './sign.validation'

import { styles } from './styles'
import { RP } from '../../../utils/constants/routes.constants'

export const SignUpPlayer = ({ navigation }) => {
    const { formatMessage } = useIntl()
    const steps = [
        formatMessage({ id: 'text.personalInformation' }),
        formatMessage({ id: 'text.educationAndSocioeconomicInformation' }),
        formatMessage({ id: 'text.medicalInformation' }),
    ]

    const { currentStep, nextStep, prevStep, isLastStep, isFirstStep } =
        useStep(steps)

    const onCompleted = () => navigation.navigate(RP.listPlayers)

    const onError = err => console.warn('Fail', err)

    const [mutation, { loading, error, data }] = useMutation(
        { functionFetch: api.player.signUpPlayer },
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
            const form = new FormData()

            Object.entries(value).forEach(([key, value]) => {
                console.log([key, value])

                form.append(key, value)
            })

            mutation(form)
        },
    })

    useEffect(() => headerShows(navigation), [])

    const onPrev = () => prevStep()

    const onNext = () => {
        nextStep(SignPlayerSchema[currentStep], values, setErrors, setTouched)
    }

    const onFinish = () => (isLastStep ? handleSubmit() : onNext())

    const getStepValues = step => {
        switch (step) {
            case 0: // Step One - Personal Information
                return {
                    avatar: values.avatar,
                    name: values.name,
                    birthdate: values.birthdate,
                }
            case 1: // Step Two - Education and Socioeconomic
                return {
                    socioeconomicStratum: values.socioeconomicStratum,
                    typeSchool: values.typeSchool,
                    educationLevel: values.educationLevel,
                }
            case 2: // Step Three - Medical Information
                return {
                    familyHistory: values.familyHistory,
                    comorbidity: values.comorbidity,
                    intelligenceTest: values.intelligenceTest,
                    presentsPsychiatricDiagnosis:
                        values.presentsPsychiatricDiagnosis,
                    presentsNeurologicalDiagnosis:
                        values.presentsNeurologicalDiagnosis,
                    useMedications: values.useMedications,
                }
            default:
                return {}
        }
    }

    const renderStepContent = () => {
        const stepValues = getStepValues(currentStep)
        const stepErrors = {}
        const stepTouched = {}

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

    return (
        <ImgBackground title={formatMessage({ id: 'text.signPlayer' })}>
            <Steps steps={steps} currentStep={currentStep} />
            <View style={styles.content}>
                {renderStepContent()}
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
                            <AntDesign
                                name='checkcircleo'
                                color='black'
                                style={styles.icon}
                            />
                        ) : (
                            <AntDesign
                                name='rightcircleo'
                                color='black'
                                style={styles.icon}
                            />
                        )}
                    </TouchableOpacity>
                </View>
            </View>
        </ImgBackground>
    )
}

export default SignUpPlayer
