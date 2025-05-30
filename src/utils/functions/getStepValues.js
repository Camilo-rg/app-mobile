export const getStepValues = ({ step, values }) => {
    switch (step) {
        case 0:
            return {
                avatar: values?.avatar,
                name: values?.name,
                gender: values?.gender,
                birthDate: values?.birthdate,
            }
        case 1:
            return {
                municipality: values?.municipality,
                socioeconomicStratum: values?.socioeconomicStratum,
                typeSchool: values?.typeSchool,
                educationLevel: values?.educationLevel,
            }
        case 2:
            return {
                familyHistory: values?.familyHistory,
                comorbidity: values?.comorbidity,
                intelligenceTest: values?.intelligenceTest,
                presentsPsychiatricDiagnosis: values?.presentsPsychiatricDiagnosis,
                presentsNeurologicalDiagnosis: values?.presentsNeurologicalDiagnosis,
                useMedications: values?.useMedications,
            }
        default:
            return {}
    }
}
