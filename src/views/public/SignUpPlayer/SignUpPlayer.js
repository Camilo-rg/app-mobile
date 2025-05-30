import { useFormik } from 'formik'
import { useEffect } from 'react'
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
import { formatForm } from '../../../utils/functions/formatForm'

export const SignUpPlayer = ({ navigation }) => {
    const { formatMessage } = useIntl()
    const steps = [
        formatMessage({ id: 'text.personalInformation' }),
        formatMessage({ id: 'text.educationAndSocioeconomicInformation' }),
        formatMessage({ id: 'text.medicalInformation' }),
    ]

    const { currentStep, nextStep, prevStep, isLastStep, isFirstStep } =
        useStep(steps)

    const onCompleted = () => {
        navigation.navigate(RP.listPlayers)
    }
    const onError = err => console.warn('Fail', err)

    const [mutation /* { loading, error, data } */] = useMutation(
        { functionFetch: api.player.signUpPlayer },
        onCompleted,
        onError
    )

    const handleOnSubmit = async value => {
        try {
            const res = await mutation(formatForm(value))
            console.log('Server response:', res)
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
        onSubmit: async value => handleOnSubmit(value),
    })

    useEffect(() => headerShows(navigation), [])

    const onPrev = () => prevStep()

    const onNext = () => {
        nextStep(SignPlayerSchema[currentStep], values, setErrors, setTouched)
    }

    const onFinish = () => (isLastStep ? handleSubmit() : onNext())

    const getStepValues = step => {
        switch (step) {
            case 0:
                return {
                    avatar: values.avatar,
                    name: values.name,
                    gender: values.gender,
                    birthDate: values.birthDate,
                }
            case 1:
                return {
                    municipality: values.municipality,
                    socioeconomicStratum: values.socioeconomicStratum,
                    typeSchool: values.typeSchool,
                    educationLevel: values.educationLevel,
                }
            case 2:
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
