import * as Yup from 'yup'

export const SignPlayerSchema = [
    // Step 1: Personal Info
    Yup.object({
        name: Yup.string()
            .required('Name is required')
            .min(2, 'Name must be at least 2 characters long'),
        birthdate: Yup.date()
            .required('Birthdate is required')
            .min(new Date(2000, 0, 1), 'Birthdate must be after January 1, 2000'),
    }),

    // Step 2: Medical History
    Yup.object().shape({
        familyHistory: Yup.string().required('Family History is required'),
        socioeconomicStratum: Yup.string().required(
            'Socioeconomic Stratum is required'
        ),
        typeSchool: Yup.string().required('Type of School is required'),
        educationLevel: Yup.string().required('Education Level is required'),
        comorbidity: Yup.boolean().required('Comorbidity is required'),
    }),

    // Step 3: Neurological & Medications
    Yup.object({
        presentsNeurologicalDiagnosis: Yup.object({
            yes: Yup.boolean(),
            description: Yup.string().when('yes', {
                is: true,
                then: Yup.string().required('Description is required'),
                otherwise: Yup.string().nullable(),
            }),
        }),
        useMedications: Yup.object({
            yes: Yup.boolean(),
            description: Yup.string().when('yes', {
                is: true,
                then: Yup.string().required('Description is required'),
                otherwise: Yup.string().nullable(),
            }),
        }),
    }),
]

export const initialValues = {
    avatar: '',
    name: '',
    birthDate: '',
    comorbidity: false,
    familyHistory: '',
    socioeconomicStratum: '',
    typeSchool: '',
    educationLevel: '',
    intelligenceTest: {
        yes: false,
        description: '',
    },
    presentsPsychiatricDiagnosis: {
        yes: false,
        description: '',
    },
    presentsNeurologicalDiagnosis: {
        yes: false,
        description: '',
    },
    useMedications: {
        yes: true,
        whichOnes: '',
        dosage: '',
        timeUsing: '',
    },
}
