import { useFormik } from 'formik'
import React, { useEffect } from 'react'
import { AntDesign } from '@expo/vector-icons'
import { View, TouchableOpacity, Text } from 'react-native'

import Steps from '../../../components/Steps'
import Titles from '../../../components/Titles/Titles'
import { StepOne, StepTwo, StepThree } from '../../../components/Steps'

import useStep from '../../../hooks/useStep/useStep'
import { headerShows } from '../../../utils/functions/headerShows'
import { SignPlayerSchema, initialValues } from './sign.validation'
import { styles } from './styles'
import useIntl from '../../../hooks/useIntl'

export const SignPlayer = ({ navigation }) => {
    const { formatMessage } = useIntl()
    const steps = [
        formatMessage({ id: 'text.personalInformation' }),
        formatMessage({ id: 'text.medicalInformation' }),
        formatMessage({ id: 'text.educationAndSocioeconominsInformation' }),
    ]
    const { currentStep, nextStep, prevStep, isLastStep, isFirstStep } =
        useStep(steps)

    const handleFinish = values => console.log('here', values)

    const {
        handleChange,
        handleBlur,
        values,
        errors,
        touched,
        handleSubmit,
        setFieldValue,
    } = useFormik({
        initialValues,
        /*    validationSchema: SignPlayerSchema[currentStep], */
        onSubmit: values => handleFinish(values),
    })

    useEffect(() => headerShows(navigation))

    const onPrev = () => prevStep()

    const onNext = () =>
        currentStep === steps.length - 1 ? handleSubmit() : nextStep()

    const renderStepContent = () => {
        switch (currentStep) {
            case 0:
                return (
                    <StepOne
                        values={values}
                        errors={errors}
                        touched={touched}
                        handleChange={handleChange}
                        handleBlur={handleBlur}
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
                        handleBlur={handleBlur}
                    />
                )
            case 2:
                return (
                    <StepThree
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
                <TouchableOpacity onPress={onNext}>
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
