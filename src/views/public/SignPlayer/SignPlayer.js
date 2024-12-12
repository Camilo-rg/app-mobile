import React, { useEffect, useState } from 'react'
import { View, TouchableOpacity } from 'react-native'

import Titles from '../../../components/Titles/Titles'
import { styles } from './styles'
import useStep from '../../../hooks/useStep/useStep'
import Steps from '../../../components/Steps'
import { AntDesign } from '@expo/vector-icons'
import { StepOne, StepTwo, StepThree } from '../../../components/Steps'
import { headerShows } from '../../../utils/functions/headerShows'

export const SignPlayer = ({ navigation }) => {
    const steps = ['Personal Info', 'Medical History', 'Education & Socioeconomic']

    const [formData, setFormData] = useState({
        comorbidity: false,
        familyHistory: '',
        intelligenceTest: '',
        presentsPsychiatricDiagnosis: '',
        presentsNeurologicalDiagnosis: '',
        useMedications: '',
        name: '',
        birthDate: '',
        avatar: '',
        socioeconomicStratum: '',
        typeSchool: '',
        educationLevel: '',
    })

    const handleInputChange = (name, value) => {
        setFormData({ ...formData, [name]: value })
    }

    useEffect(() => headerShows(navigation))

    const { currentStep, nextStep, prevStep, isLastStep, isFirstStep } =
        useStep(steps)

    const onPrev = () => prevStep()

    const onNext = () => nextStep()

    const renderStepContent = ({ style }) => {
        switch (currentStep) {
            case 0:
                return (
                    <StepOne
                        styles={style}
                        handleInputChange={handleInputChange}
                        formData={formData}
                    />
                )
            case 1:
                return (
                    <StepTwo
                        styles={style}
                        handleInputChange={handleInputChange}
                        formData={formData}
                    />
                )
            case 2:
                return (
                    <StepThree
                        styles={style}
                        handleInputChange={handleInputChange}
                        formData={formData}
                    />
                )
            default:
                return <Text>Unknown Steps</Text>
        }
    }

    return (
        <View style={styles.container}>
            <Titles title='Registro de jugador' style={styles.title} />
            <Steps steps={steps} currentStep={currentStep} />
            <View style={styles.content}>
                {renderStepContent({ style: styles })}
            </View>
            <View style={styles.navigation}>
                <TouchableOpacity onPress={onPrev}>
                    <AntDesign
                        name='leftcircleo'
                        size={24}
                        color='black'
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
