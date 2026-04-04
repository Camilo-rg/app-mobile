import * as Yup from 'yup'

export const createSignUpSchema = formatMessage => {
  const requiredField = formatMessage({
    id: 'text.itemRequiredObj',
    objVars: {
      item: formatMessage({ id: 'text.name' }),
      required: formatMessage({ id: 'text.required' }),
    },
  })
  return [
    Yup.object({
      avatar: Yup.object()
        .shape({
          uri: Yup.string().required(
            formatMessage({ id: 'text.avatarUriRequired' }),
          ),
          type: Yup.string(),
          name: Yup.string(),
        })
        .required(formatMessage({ id: 'text.avatarRequired' })),
      name: Yup.string()
        .required(requiredField)
        .min(
          3,
          formatMessage({
            id: 'text.minLengthObj',
            objVars: { field: formatMessage({ id: 'text.name' }), min: 3 },
          }),
        )
        .max(
          60,
          formatMessage({
            id: 'text.maxLengthObj',
            objVars: { field: formatMessage({ id: 'text.name' }), max: 60 },
          }),
        ),
      gender: Yup.string().required(
        formatMessage({
          id: 'text.requiredFieldObj',
          objVars: { field: formatMessage({ id: 'text.gender' }) },
        }),
      ),
      birthDate: Yup.string().required(
        formatMessage({
          id: 'text.requiredFieldObj',
          objVars: { field: formatMessage({ id: 'text.birthDate' }) },
        }),
      ),
    }),

    Yup.object({
      municipality: Yup.string().required(
        formatMessage({
          id: 'text.requiredFieldObj',
          objVars: { field: formatMessage({ id: 'text.municipality' }) },
        }),
      ),
      socioeconomicStratum: Yup.string().required(
        formatMessage({
          id: 'text.requiredFieldObj',
          objVars: { field: formatMessage({ id: 'text.socioeconomicStratum' }) },
        }),
      ),
      typeSchool: Yup.string().required(
        formatMessage({
          id: 'text.requiredFieldObj',
          objVars: { field: formatMessage({ id: 'text.typeSchool' }) },
        }),
      ),
      educationLevel: Yup.string().required(
        formatMessage({
          id: 'text.requiredFieldObj',
          objVars: { field: formatMessage({ id: 'text.educationLevel' }) },
        }),
      ),
    }),

    Yup.object({
      familyHistory: Yup.string()
        .required(
          formatMessage({
            id: 'text.requiredFieldObj',
            objVars: { field: formatMessage({ id: 'text.familyHistory' }) },
          }),
        )
        .min(
          10,
          formatMessage({
            id: 'text.minLengthObj',
            objVars: { field: formatMessage({ id: 'text.familyHistory' }), min: 10 },
          }),
        )
        .max(
          100,
          formatMessage({
            id: 'text.maxLengthObj',
            objVars: {
              field: formatMessage({ id: 'text.familyHistory' }),
              max: 100,
            },
          }),
        ),
      comorbidity: Yup.boolean().nullable(),
      intelligenceTest: Yup.object().shape({
        yes: Yup.boolean(),
        description: Yup.string()
          .test(
            'description-required-if-yes',
            formatMessage({
              id: 'text.requiredFieldObj',
              objVars: { field: formatMessage({ id: 'text.intelligenceTest' }) },
            }),
            function (value) {
              return !this.parent.yes || (value && value.length > 0)
            },
          )
          .test(
            'description-min-length',
            formatMessage({
              id: 'text.minLengthObj',
              objVars: {
                field: formatMessage({ id: 'text.intelligenceTest' }),
                min: 10,
              },
            }),
            function (value) {
              return !this.parent.yes || (value && value.length >= 10)
            },
          )
          .test(
            'description-max-length',
            formatMessage({
              id: 'text.maxLengthObj',
              objVars: {
                field: formatMessage({ id: 'text.intelligenceTest' }),
                max: 100,
              },
            }),
            function (value) {
              return !this.parent.yes || (value && value.length <= 100)
            },
          ),
      }),
      presentsPsychiatricDiagnosis: Yup.object().shape({
        yes: Yup.boolean(),
        description: Yup.string().test(
          'description-required-if-yes',
          formatMessage({
            id: 'text.requiredFieldObj',
            objVars: {
              field: formatMessage({ id: 'text.presentsPsychiatricDiagnosis' }),
            },
          }),
          function (value) {
            return !this.parent.yes || (value && value.length > 0)
          },
        ),
      }),
      presentsNeurologicalDiagnosis: Yup.object().shape({
        yes: Yup.boolean(),
        description: Yup.string().test(
          'description-required-if-yes',
          formatMessage({
            id: 'text.requiredFieldObj',
            objVars: {
              field: formatMessage({ id: 'text.presentsNeurologicalDiagnosis' }),
            },
          }),
          function (value) {
            return !this.parent.yes || (value && value.length > 0)
          },
        ),
      }),
      useMedications: Yup.object().shape({
        yes: Yup.boolean(),
        whichOnes: Yup.string().test(
          'whichOnes-required-if-yes',
          formatMessage({
            id: 'text.requiredFieldObj',
            objVars: { field: formatMessage({ id: 'text.whichOnes' }) },
          }),
          function (value) {
            return !this.parent.yes || (value && value.length > 0)
          },
        ),
        dosage: Yup.string().test(
          'dosage-required-if-yes',
          formatMessage({
            id: 'text.requiredFieldObj',
            objVars: { field: formatMessage({ id: 'text.dosage' }) },
          }),
          function (value) {
            return !this.parent.yes || (value && value.length > 0)
          },
        ),
        timeUsing: Yup.string().test(
          'timeUsing-required-if-yes',
          formatMessage({
            id: 'text.requiredFieldObj',
            objVars: { field: formatMessage({ id: 'text.timeUsing' }) },
          }),
          function (value) {
            return !this.parent.yes || (value && value.length > 0)
          },
        ),
      }),
    }),
  ]
}

export const initialValues = {
  avatar: null,
  name: '',
  gender: '',
  birthDate: null,
  socioeconomicStratum: '',
  typeSchool: '',
  educationLevel: '',
  familyHistory: '',
  comorbidity: false,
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
    yes: false,
    whichOnes: '',
    dosage: '',
    timeUsing: '',
  },
}
