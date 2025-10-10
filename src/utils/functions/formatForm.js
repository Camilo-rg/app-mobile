export const formatForm = value => {
  console.log('value before formatForm', value)

  const formData = new FormData()

  // Agregar el avatar primero
  if (value.avatar && value.avatar.uri) {
    formData.append('avatar', {
      uri: value.avatar.uri,
      name: value.avatar.fileName,
      type: value.avatar.mimeType,
    })
  }

  const extractAndAppendSubJsonToFormData = (parentKey, value) => {
    Object.entries(value).forEach(item => {
      formData.append(`${parentKey}[${item[0]}]`, item[1])
    })
  }

  Object.entries(value).forEach(item => {
    // Excluir el avatar ya que ya fue agregado
    if (item[0] === 'avatar') return

    if (typeof item[1] === 'object')
      //caso complejo, diferente a file
      extractAndAppendSubJsonToFormData(item[0], item[1])
    // caso de objectos simples
    else formData.append(item[0], item[1])
  })

  return formData
}
