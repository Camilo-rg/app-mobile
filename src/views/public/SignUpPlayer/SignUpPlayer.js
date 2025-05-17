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
        console.log('introoo')
        navigation.navigate(RP.listPlayers)
    }
    const onError = err => console.warn('Fail', err)

    const [mutation /* { loading, error, data } */] = useMutation(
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
        onSubmit: async value => {
            try {
                console.log('Form values before submission:', value)
                const form = new FormData()

                // Helper function to append nested objects
                const appendFormData = (data, parentKey) => {
                    Object.entries(data).forEach(([key, value]) => {
                        const formKey = parentKey ? `${parentKey}[${key}]` : key

                        if (formKey === 'avatar' && value) {
                            // Manejar el avatar como un archivo
                            const imageFile = {
                                uri: value.uri,
                                type: value.mimeType || 'image/jpeg',
                                name: value.fileName || 'photo.jpg',
                            }
                            console.log('Appending avatar:', imageFile)
                            form.append('avatar', imageFile)
                        } else if (
                            typeof value === 'object' &&
                            value !== null &&
                            !(value instanceof File) &&
                            !(value instanceof Blob)
                        ) {
                            // Si es un objeto anidado (pero no un File/Blob como el avatar), aplanar recursivamente
                            appendFormData(value, formKey)
                        } else if (value !== null && value !== undefined) {
                            // Para valores primitivos y el archivo avatar
                            console.log(`Appending ${formKey}:`, value)
                            form.append(formKey, value)
                        }
                        // Ignorar valores null o undefined
                    })
                }

                // Empezar a aplanar desde los valores raíz del formulario
                appendFormData(value)

                console.log('FormData being sent:', form)
                const response = await mutation(form)
                console.log('Server response:', response)
            } catch (error) {
                console.error('Error submitting form:', error)
            }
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
            case 0:
                return {
                    avatar: values.avatar,
                    name: values.name,
                    birthdate: values.birthdate,
                }
            case 1:
                return {
                    department: values.department,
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
            console.log(stepValues)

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
