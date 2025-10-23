export const checkboxFields = ({ formatMessage }) => {
  // Convertir los values en un array de objetos para mapear
  return [
    {
      title: formatMessage({ id: 'text.intelligenceTest' }),
      field: 'intelligenceTest',
      descriptionName: 'intelligenceTest.description',
    },
    {
      title: formatMessage({ id: 'text.presentsPsychiatricDiagnosis' }),
      field: 'presentsPsychiatricDiagnosis',
      descriptionName: 'presentsPsychiatricDiagnosis.description',
    },
    {
      title: formatMessage({ id: 'text.presentsNeurologicalDiagnosis' }),
      field: 'presentsNeurologicalDiagnosis',
      descriptionName: 'presentsNeurologicalDiagnosis.description',
    },
    {
      title: formatMessage({ id: 'text.useMedications' }),
      field: 'useMedications',
      descriptionName: [
        {
          placeholder: 'useMedications.dosage',
          description: 'useMedications.dosage',
          title: formatMessage({ id: 'text.dosage' }),
        },
        {
          placeholder: 'useMedications.timeUsing',
          description: 'useMedications.timeUsing',
          title: formatMessage({ id: 'text.timeUsing' }),
        },
        {
          placeholder: 'useMedications.whichOnes',
          description: 'useMedications.whichOnes',
          title: formatMessage({ id: 'text.whichOnes' }),
        },
      ],
    },
  ]
}
