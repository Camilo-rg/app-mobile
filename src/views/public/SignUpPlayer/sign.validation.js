import * as Yup from 'yup'

export const SignPlayerSchema = [
    Yup.object({
        avatar: Yup.object()
            .shape({
                uri: Yup.string().required('Avatar URI is required'),
                type: Yup.string(),
                name: Yup.string(),
            })
            .required('Avatar is required'),
        name: Yup.string()
            .required('Name is required')
            .min(2, 'Name must be at least 2 characters long')
            .max(20, 'Name must be at least 2 characters long'),
        birthdate: Yup.date()
            .required('Birthdate is required')
            .transform((value, originalValue) => {
                const parsedDate = new Date(originalValue)
                return isNaN(parsedDate) ? new Date(null) : parsedDate
            })
            .test('valid-date', 'Invalid date format', value => !isNaN(value))
            .max(new Date(2020, 1, 1), 'Birthdate must be after January 1, 2020'),
    }),

    Yup.object({
        socioeconomicStratum: Yup.string().required(
            'Socioeconomic Stratum is required'
        ),
        typeSchool: Yup.string().required('Type of School is required'),
        educationLevel: Yup.string().required('Education Level is required'),
    }),

    Yup.object({
        familyHistory: Yup.string()
            .required('Family History is required')
            .min(10, 'Family History must be at least 10 characters long')
            .max(100, 'Name must be at least 2 characters long'),
        comorbidity: Yup.boolean().nullable(),
        intelligenceTest: Yup.object().shape({
            yes: Yup.boolean(),
            description: Yup.string()
                .test(
                    'description-required-if-yes',
                    'Description is required',
                    function (value) {
                        return !this.parent.yes || (value && value.length > 0)
                    }
                )
                .test(
                    'description-min-length',
                    'Description must be at least 10 characters long',
                    function (value) {
                        return !this.parent.yes || (value && value.length >= 10)
                    }
                )
                .test(
                    'description-max-length',
                    'Description must be at most 100 characters long',
                    function (value) {
                        return !this.parent.yes || (value && value.length <= 100)
                    }
                ),
        }),
        presentsPsychiatricDiagnosis: Yup.object().shape({
            yes: Yup.boolean(),
            description: Yup.string().test(
                'description-required-if-yes',
                'Description is required',
                function (value) {
                    return !this.parent.yes || (value && value.length > 0)
                }
            ),
        }),
        presentsNeurologicalDiagnosis: Yup.object().shape({
            yes: Yup.boolean(),
            description: Yup.string().test(
                'description-required-if-yes',
                'Description is required',
                function (value) {
                    return !this.parent.yes || (value && value.length > 0)
                }
            ),
        }),
    }),
]

/*[
     // Step 1: Personal Info
    Yup.object({
        avatar: Yup.string()
            .required('Avatar is required')
            .matches(
                /^data:image\/(png|jpg|jpeg);base64,/,
                'Avatar must be a valid image'
            ),
        name: Yup.string()
            .required('Name is required')
            .min(2, 'Name must be at least 2 characters long'),
        birthdate: Yup.date()
            .required('Birthdate is required')
            .min(new Date(2000, 0, 1), 'Birthdate must be after January 1, 2000'),
    }),

    // Step 2: Medical History
    Yup.object().shape({
        socioeconomicStratum: Yup.string().required(
            'Socioeconomic Stratum is required'
        ),
        typeSchool: Yup.string().required('Type of School is required'),
        educationLevel: Yup.string().required('Education Level is required'),
    }),

    // Step 3: Neurological & Medications
    Yup.object({
        familyHistory: Yup.string().required('Family History is required'),
        comorbidity: Yup.boolean().nullable(),
        intelligenceTest: Yup.object({
            yes: Yup.boolean(),
            description: Yup.string().when('yes', {
                is: true,
                then: Yup.string().required('Description is required'),
                otherwise: Yup.string().nullable(),
            }),
        }).nullable(),
        presentsPsychiatricDiagnosis: Yup.object({
            yes: Yup.boolean(),
            description: Yup.string().when('yes', {
                is: true,
                then: Yup.string().required('Description is required'),
                otherwise: Yup.string().nullable(),
            }),
        }).nullable(),
        presentsNeurologicalDiagnosis: Yup.object({
            yes: Yup.boolean(),
            description: Yup.string().when('yes', {
                is: true,
                then: Yup.string().required('Description is required'),
                otherwise: Yup.string().nullable(),
            }),
        }).nullable(),
          useMedications: Yup.object({
            yes: Yup.boolean(),
            description: Yup.string().when('yes', {
                is: true,
                then: Yup.string().required('Description is required'),
                otherwise: Yup.string().nullable(),
            }),
        }),
    }),
] */

export const initialValues = {
    avatar: null,
    name: '',
    birthdate: null,
    socioeconomicStratum: '',
    typeSchool: '',
    educationLevel: '',
    familyHistory: '',
    comorbidity: false,
    department: '',
    municipality: '',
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
